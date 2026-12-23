import {useEffect, useState} from 'react';
import {formatDate, formatTimeRange} from './format.js';

const DEFAULT_DATE = '2026-12-14';

export default function RoomsPage({onSelectRoom}) {
  const [date, setDate] = useState(DEFAULT_DATE);
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');

    fetch(`/api/rooms?date=${encodeURIComponent(date)}`)
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng họp');
        return response.json();
      })
      .then((data) => {
        if (active) setRooms(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [date]);

  return (
    <section>
      <h1 className="page-title">Phòng họp</h1>

      <div className="toolbar">
        <label className="date-pill">
          <span>Ngày: {formatDate(date)}</span>
          <input
            type="date"
            aria-label="Chọn ngày xem phòng họp"
            value={date}
            onChange={(event) => {
              if (event.target.value) setDate(event.target.value);
            }}
            onClick={(event) => event.currentTarget.showPicker?.()}
          />
        </label>
      </div>

      {error && <p className="status-text is-error">{error}</p>}
      {loading && <p className="status-text">Đang tải danh sách phòng họp...</p>}

      {!loading && !error && (
        <div className="card-grid">
          {rooms.map((room) => (
            <article className="card" key={room.id}>
              <h2 className="card-title">{room.name}</h2>
              <p className="card-meta">Sức chứa: {room.capacity} người</p>
              <div className="card-slots">
                {room.bookings && room.bookings.length > 0 ? (
                  room.bookings.map((booking) => (
                    <p className="card-meta" key={booking.id}>
                      {formatTimeRange(booking.startTime, booking.endTime)} đã đặt
                    </p>
                  ))
                ) : (
                  <p className="card-meta">Còn trống cả ngày</p>
                )}
              </div>
              <div className="card-actions">
                <button className="btn-primary" type="button" onClick={() => onSelectRoom(room.id)}>
                  Đặt phòng này
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
