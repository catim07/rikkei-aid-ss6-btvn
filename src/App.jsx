import {useState} from 'react';
import BookingForm from './BookingForm.jsx';
import MyBookingsPage from './MyBookingsPage.jsx';
import RoomsPage from './RoomsPage.jsx';

const NAV_ITEMS = [
  {id: 'book', label: 'Đặt phòng'},
  {id: 'rooms', label: 'Phòng họp'},
  {id: 'my-bookings', label: 'Lịch của tôi'},
];

export default function App() {
  const [page, setPage] = useState('book');
  const [selectedRoomId, setSelectedRoomId] = useState('1');

  const handleSelectRoom = (roomId) => {
    setSelectedRoomId(String(roomId));
    setPage('book');
  };

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <span className="brand">Đặt phòng họp</span>
          <nav className="nav" aria-label="Điều hướng chính">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                className={page === item.id ? 'nav-link is-active' : 'nav-link'}
                aria-current={page === item.id ? 'page' : undefined}
                onClick={() => setPage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      </header>

      <main className="main-content">
        {page === 'book' && <BookingForm selectedRoomId={selectedRoomId} />}
        {page === 'rooms' && <RoomsPage onSelectRoom={handleSelectRoom} />}
        {page === 'my-bookings' && <MyBookingsPage />}
      </main>
    </div>
  );
}
