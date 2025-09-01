import React, { useEffect, useState } from 'react';
import { getAllHajBookings, handleHajBookingRequest } from '../services/api'; 
import './HajBookingsList.css';

const HajBookingsList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modal, setModal] = useState({
    isOpen: false,
    bookingId: null,
    reason: '',
  });

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        setLoading(true);
        const data = await getAllHajBookings();
        setBookings(data);
        setError('');
      } catch (error) {
        setError('حدث خطأ أثناء جلب حجوزات الحج.');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const processBooking = async (bookingId, status, reason = null) => {
    try {
      await handleHajBookingRequest(bookingId, status, reason);
      setBookings(prevBookings =>
        prevBookings.map(b =>
          b.id === bookingId ? { ...b, status: status } : b
        )
      );
      if (modal.isOpen) {
        setModal({ isOpen: false, bookingId: null, reason: '' });
      }
      alert('تمت معالجة الطلب بنجاح!');
    } catch (err) {
      alert('فشل في معالجة الطلب. يرجى المحاولة مرة أخرى.');
    }
  };

  const openRejectModal = (bookingId) => {
    setModal({ isOpen: true, bookingId: bookingId, reason: '' });
  };
  
  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return { text: 'قيد المراجعة', className: 'status-pending' };
      case 'approved':
        return { text: 'مقبول', className: 'status-approved' };
      case 'rejected':
        return { text: 'مرفوض', className: 'status-rejected' };
      default:
        return { text: status, className: '' };
    }
  };


  if (loading) {
    return (
      <div className="haj-bookings-container">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  if (error) {
    return <div className="haj-bookings-container">{error}</div>;
  }
  
  if (!bookings.length) {
    return <div className="haj-bookings-container">لا توجد حجوزات حالياً.</div>;
  }

  return (
    <div className="haj-bookings-container">
      <h2>حجوزات رحلات الحج/العمرة</h2>
      <table className="haj-bookings-table">
        <thead>
          <tr>
            <th>رقم الحجز</th>
            <th>المستخدم</th>
            <th>نوع الباقة</th>
            <th>الحالة</th>
            <th>تاريخ الإنشاء</th>
            <th>الإجراءات</th> 
          </tr>
        </thead>
        <tbody>
          {bookings.map((b) => {
            const statusInfo = getStatusInfo(b.status);
            return (
              <tr key={b.id}>
                <td>{b.id}</td>
                <td>{b.user_name || 'غير متوفر'}</td>
                <td>{b.package_type === 'haj' ? 'حج' : 'عمرة'}</td>
                <td>
                  <span className={`status-badge ${statusInfo.className}`}>
                    {statusInfo.text}
                  </span>
                </td>
                <td>{new Date(b.created_at).toLocaleDateString()}</td>
                <td className="action-buttons-cell">
                  {b.status === 'pending' ? (
                    <>
                      <button className="action-btn btn-approve" onClick={() => processBooking(b.id, 'approved')}>
                        قبول
                      </button>
                      <button className="action-btn btn-reject" onClick={() => openRejectModal(b.id)}>
                        رفض
                      </button>
                    </>
                  ) : (
                    <span className="status-processed">تمت المعالجة</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {modal.isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>سبب رفض الحجز رقم {modal.bookingId}</h3>
            <textarea
              placeholder="اكتب سبب الرفض هنا..."
              value={modal.reason}
              onChange={(e) => setModal({ ...modal, reason: e.target.value })}
            />
            <div className="modal-buttons">
              <button
                className="action-btn"
                style={{ backgroundColor: 'var(--grey-accent)' }}
                onClick={() => setModal({ isOpen: false, bookingId: null, reason: '' })}
              >
                إلغاء
              </button>
              <button
                className="action-btn btn-reject"
                onClick={() => processBooking(modal.bookingId, 'rejected', modal.reason)}
              >
                تأكيد الرفض
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HajBookingsList;