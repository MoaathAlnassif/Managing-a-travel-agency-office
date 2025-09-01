import React, { useEffect, useState } from 'react';
import { getAllVisaBookings, updateVisaBookingStatus } from '../services/api';
import './VisaBookingsList.css';

const VisaBookingsList = () => {
  const [visaBookings, setVisaBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [modal, setModal] = useState({
    isOpen: false,
    bookingId: null,
    reason: '',
  });

  const statusMap = {
    pending: 'قيد المراجعة',
    approved: 'مقبول',
    rejected: 'مرفوض',
  };

  useEffect(() => {
    const fetchVisaBookings = async () => {
      try {
        const data = await getAllVisaBookings();
        setVisaBookings(data);
      } catch (error) {
        alert('حدث خطأ أثناء جلب طلبات التأشيرات.');
      } finally {
        setLoading(false);
      }
    };
    fetchVisaBookings();
  }, []);

  const handleStatusUpdate = async (bookingId, newStatus, reason = null) => {
    try {
      await updateVisaBookingStatus(bookingId, newStatus, reason);
      setVisaBookings(prevBookings =>
        prevBookings.map(booking =>
          booking.id === bookingId ? { ...booking, status: newStatus } : booking
        )
      );
      if (modal.isOpen) {
        setModal({ isOpen: false, bookingId: null, reason: '' });
      }
      alert('تم تحديث حالة الطلب بنجاح.');
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء تحديث حالة الطلب.');
    }
  };

  const openRejectModal = (bookingId) => {
    setModal({ isOpen: true, bookingId: bookingId, reason: '' });
  };

  if (loading) {
    return <div className="visa-bookings-list-container">جاري تحميل طلبات التأشيرات...</div>;
  }

  return (
    <div className="visa-bookings-list-container">
      <h2>قائمة طلبات التأشيرات</h2>
      
      {visaBookings.length === 0 ? (
        <p style={{textAlign: 'center', fontSize: '1.2rem', padding: '2rem 0'}}>
          لا توجد طلبات تأشيرات متاحة حالياً.
        </p>
      ) : (
        <table className="visa-bookings-table">
          <thead>
            <tr>
              <th>رقم الطلب</th>
              <th>اسم المستخدم</th>
              <th>الحالة</th>
              <th>تاريخ الإنشاء</th>
              <th>الملفات</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {visaBookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{booking.user?.name || booking.user_name || 'غير متوفر'}</td>
                <td>
                  <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                    {statusMap[booking.status] || booking.status}
                  </span>
                </td>
                <td>{new Date(booking.created_at).toLocaleDateString()}</td>
                <td className="file-links-cell">
               {booking.PhotoFile && (
               <a 
                href={`http://127.0.0.1:8000/storage/${booking.PhotoFile}`} 
              target="_blank" 
                            rel="noopener noreferrer"
                             className="action-btn btn-download"
                >
           الصورة
                </a>
                 )}
             {booking.PassportFile && (
              <a 
                  href={`http://127.0.0.1:8000/storage/${booking.PassportFile}`} 
              target="_blank" 
                      rel="noopener noreferrer"
                      className="action-btn btn-download"
                  >
                     الجواز
                          </a>
                     )}
              </td>
                <td className="action-buttons-cell">
                  {booking.status === 'pending' ? (
                    <>
                      <button
                        className="action-btn btn-approve"
                        onClick={() => handleStatusUpdate(booking.id, 'approved')}
                      >
                        قبول
                      </button>
                      <button
                        className="action-btn btn-reject"
                        onClick={() => openRejectModal(booking.id)}
                      >
                        رفض
                      </button>
                    </>
                  ) : (
                    <span className="status-processed">تمت المعالجة</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      {modal.isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>سبب رفض الطلب رقم {modal.bookingId}</h3>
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
                onClick={() => handleStatusUpdate(modal.bookingId, 'rejected', modal.reason)}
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

export default VisaBookingsList;