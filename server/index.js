import {createServer} from 'node:http';
import {db} from './db.js';

const send = (response, status, body) => {
  response.writeHead(status, {'content-type': 'application/json; charset=utf-8'});
  response.end(JSON.stringify(body));
};

const readJsonBody = async (request) => {
  let raw = '';
  for await (const chunk of request) raw += chunk;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
};

createServer(async (request, response) => {
  const url = new URL(request.url, 'http://localhost');

  if (request.method === 'GET' && url.pathname === '/api/rooms') {
    const rooms = db.prepare('SELECT id, name, capacity FROM rooms ORDER BY id ASC').all();
    const date = url.searchParams.get('date');
    if (!date) return send(response, 200, rooms);

    const activeBookings = db
      .prepare(
        `SELECT id, room_id AS roomId, owner, title, date, start_time AS startTime, end_time AS endTime
         FROM bookings
         WHERE date = ? AND cancelled_at IS NULL
         ORDER BY start_time ASC, id ASC`,
      )
      .all(date);

    const byRoom = new Map();
    for (const booking of activeBookings) {
      if (!byRoom.has(booking.roomId)) byRoom.set(booking.roomId, []);
      byRoom.get(booking.roomId).push(booking);
    }

    return send(
      response,
      200,
      rooms.map((room) => ({...room, bookings: byRoom.get(room.id) ?? []})),
    );
  }

  if (request.method === 'GET' && url.pathname === '/api/bookings') {
    const owner = url.searchParams.get('owner');
    const conditions = [];
    const params = [];
    if (owner) {
      conditions.push('b.owner = ?');
      params.push(owner);
    }
    const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
    const bookings = db
      .prepare(
        `SELECT b.id, b.room_id AS roomId, r.name AS roomName, b.owner, b.title,
                b.date, b.start_time AS startTime, b.end_time AS endTime, b.cancelled_at AS cancelledAt
         FROM bookings b
         JOIN rooms r ON r.id = b.room_id
         ${whereClause}
         ORDER BY b.date ASC, b.start_time ASC, b.id ASC`,
      )
      .all(...params);
    return send(response, 200, bookings);
  }

  if (request.method === 'POST' && url.pathname === '/api/bookings') {
    const payload = await readJsonBody(request);
    if (!payload) return send(response, 400, {error: 'Thông tin chưa hợp lệ'});

    const roomId = Number(payload.roomId);
    const owner = typeof payload.owner === 'string' ? payload.owner.trim() : '';
    const title = typeof payload.title === 'string' ? payload.title.trim() : '';
    const date = typeof payload.date === 'string' ? payload.date.trim() : '';
    const startTime = typeof payload.startTime === 'string' ? payload.startTime.trim() : '';
    const endTime = typeof payload.endTime === 'string' ? payload.endTime.trim() : '';

    if (!Number.isInteger(roomId) || !owner || !title || !date || !startTime || !endTime || endTime <= startTime) {
      return send(response, 400, {error: 'Thông tin chưa hợp lệ'});
    }

    const room = db.prepare('SELECT id FROM rooms WHERE id = ?').get(roomId);
    if (!room) return send(response, 404, {error: 'Không tìm thấy phòng họp'});

    const clash = db
      .prepare(
        `SELECT id FROM bookings
         WHERE room_id = ? AND date = ? AND cancelled_at IS NULL AND start_time < ? AND end_time > ?`,
      )
      .get(roomId, date, endTime, startTime);
    if (clash) return send(response, 409, {error: 'Phòng đã có người đặt trong giờ này'});

    const info = db
      .prepare('INSERT INTO bookings (room_id, owner, title, date, start_time, end_time) VALUES (?, ?, ?, ?, ?, ?)')
      .run(roomId, owner, title, date, startTime, endTime);
    return send(response, 201, {ok: true, id: Number(info.lastInsertRowid)});
  }

  const cancelMatch = url.pathname.match(/^\/api\/bookings\/(\d+)\/cancel$/);
  if ((request.method === 'PATCH' || request.method === 'POST') && cancelMatch) {
    const id = Number(cancelMatch[1]);
    const booking = db.prepare('SELECT id, cancelled_at AS cancelledAt FROM bookings WHERE id = ?').get(id);
    if (!booking) return send(response, 404, {error: 'Không tìm thấy lịch đặt phòng'});

    const cancelledAt = booking.cancelledAt ?? new Date().toISOString();
    if (!booking.cancelledAt) {
      db.prepare('UPDATE bookings SET cancelled_at = ? WHERE id = ?').run(cancelledAt, id);
    }
    return send(response, 200, {ok: true, id, cancelledAt});
  }

  return send(response, 404, {error: 'Không tìm thấy'});
}).listen(5191, () => console.log('API: http://localhost:5191'));
