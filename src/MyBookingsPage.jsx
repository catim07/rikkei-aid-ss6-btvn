import {useCallback, useEffect, useState} from 'react';
import {formatDate, formatTimeRange} from './format.js';

const OWNER = 'Nam';

export default function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmingId, setConfirmingId] = useState(null);
  const [cancellingId, setCancellingId] = useState(null);

  const loadBookings = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/bookings?owner=${encodeURIComponent(OWNER)}`);
      if (!response.ok) throw new Error('Không tải được lịch đặt phòng');
      const data = await response.json();
      setBookings(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadBookings();
  }, [loadBookings]);

  const confirmCancel = async (bookingId) => {
    setCancellingId(bookingId);
    setError('');
    try {
      const response = await fetch(`/api/bookings/${bookingId}/cancel`, {method: 'PATCH'});
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Không thể hủy lịch');
      setBookings((prev) =>
        prev.map((item) => (item.id === bookingId ? {...item, cancelledAt: result.cancelledAt} : item)),
      );
      setConfirmingId(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <section>
      <h1 className="page-title">Lịch của tôi</h1>

      {error && <p className="status-text is-error">{error}</p>}
      {loading && <p className="status-text">Đang tải lịch đặt phòng...</p>}

      {!loading && bookings.length === 0 && !error && (
        <p className="status-text">Bạn chưa có lịch đặt phòng nào.</p>
      )}

      {!loading && bookings.length > 0 && (
        <div className="card-grid">
          {bookings.map((booking) => {
            const isCancelled = Boolean(booking.cancelledAt);
            const isConfirming = confirmingId === booking.id;
            const isBusy = cancellingId === booking.id;

            return (
              <article className="card" key={booking.id}>
                <h2 className="card-title">{booking.title}</h2>
                <p className="card-meta">{booking.roomName}</p>
                <p className="card-meta">
                  {formatDate(booking.date)} · {formatTimeRange(booking.startTime, booking.endTime)}
                </p>
                <div>
                  <span className={isCancelled ? 'status-badge is-cancelled' : 'status-badge is-booked'}>
                    {isCancelled ? 'Đã hủy' : 'Đã đặt'}
                  </span>
                </div>

                {!isCancelled && (
                  <div className="card-actions">
                    {!isConfirming ? (
                      <button
                        className="btn-outline-danger"
                        type="button"
                        onClick={() => setConfirmingId(booking.id)}
                      >
                        Hủy lịch
                      </button>
                    ) : (
                      <div className="confirm-box" role="group" aria-label="Xác nhận hủy lịch">
                        <p className="confirm-text">Xác nhận hủy lịch này?</p>
                        <div className="confirm-buttons">
                          <button
                            className="btn-primary"
                            type="button"
                            disabled={isBusy}
                            onClick={() => confirmCancel(booking.id)}
                          >
                            {isBusy ? 'Đang hủy...' : 'Xác nhận hủy'}
                          </button>
                          <button
                            className="btn-secondary"
                            type="button"
                            disabled={isBusy}
                            onClick={() => setConfirmingId(null)}
                          >
                            Quay lại
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
