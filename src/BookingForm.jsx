import {useEffect, useState} from 'react';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({selectedRoomId}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState(() => ({...empty, roomId: selectedRoomId || empty.roomId}));
  const [feedback, setFeedback] = useState({text: '', ok: true});

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  useEffect(() => {
    if (selectedRoomId) {
      setForm((prev) => ({...prev, roomId: String(selectedRoomId)}));
    }
  }, [selectedRoomId]);

  const field = (name) => ({
    value: form[name],
    onChange: (event) => setForm({...form, [name]: event.target.value}),
  });

  const submit = async (event) => {
    event.preventDefault();
    setFeedback({text: '', ok: true});
    const response = await fetch('/api/bookings', {
      method: 'POST',
      headers: {'content-type': 'application/json'},
      body: JSON.stringify(form),
    });
    const result = await response.json();
    if (response.ok) {
      setFeedback({text: 'Đã đặt phòng', ok: true});
      setForm((prev) => ({...prev, title: ''}));
    } else {
      setFeedback({text: result.error || 'Không thể đặt phòng', ok: false});
    }
  };

  return (
    <section>
      <h1 className="page-title">Đặt phòng</h1>
      <form className="booking-card" onSubmit={submit}>
        <label className="form-field">
          <span>Phòng</span>
          <select {...field('roomId')}>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.name}
              </option>
            ))}
          </select>
        </label>
        <label className="form-field">
          <span>Nội dung</span>
          <input placeholder="Nhập tên cuộc họp" {...field('title')} />
        </label>
        <label className="form-field">
          <span>Ngày</span>
          <input type="date" {...field('date')} />
        </label>
        <div className="form-row">
          <label className="form-field">
            <span>Từ</span>
            <input type="time" {...field('startTime')} />
          </label>
          <label className="form-field">
            <span>Đến</span>
            <input type="time" {...field('endTime')} />
          </label>
        </div>
        <button className="btn-primary" type="submit">
          Đặt phòng
        </button>
        {feedback.text && (
          <p className={feedback.ok ? 'form-message is-success' : 'form-message is-error'} role="status">
            {feedback.text}
          </p>
        )}
      </form>
    </section>
  );
}
