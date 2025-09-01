import React, { useEffect, useState } from 'react';
import { getAllBookings, updateBookingStatus } from '../services/api';
import { useNavigate } from "react-router-dom";
import './BookingsList.css'; 

import { FaEye, FaCheck, FaTimes } from 'react-icons/fa';

const BookingsList = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const [modal, setModal] = useState({
    isOpen: false,
    bookingId: null,
    reason: '',
  });

  const statusMap = {
    processing:'قيد الانتظار',
    pending: 'قيد الانتظار',
    approved: 'مقبول',
    rejected: 'مرفوض',
  };
  
  const typeMap = {
    haj: 'حج',
    visa: 'تأشيرة',
    passport: 'جواز سفر',
    ticket: 'تذكرة',
  };

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const data = await getAllBookings();
        setBookings(data);
      } catch (error) {
        alert('حدث خطأ أثناء جلب الحجوزات.');
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, []);

  const handleViewDetails = (booking) => {
    navigate(`/bookings/${booking.id}`);
  };

  const processBookingStatus = async (bookingId, newStatus, reason = null) => {
    try {
      await updateBookingStatus(bookingId, newStatus, reason);
      setBookings(prevBookings =>
        prevBookings.map(booking =>
          booking.id === bookingId ? { ...booking, status: newStatus } : booking
        )
      );
      if(modal.isOpen) {
        setModal({ isOpen: false, bookingId: null, reason: '' });
      }
      alert(`تم تحديث حالة الحجز بنجاح.`);
    } catch (error) {
      alert(error.message || 'حدث خطأ أثناء تحديث حالة الحجز.');
    }
  };
  
  const openRejectModal = (bookingId) => {
    setModal({ isOpen: true, bookingId: bookingId, reason: '' });
  };

  if (loading) return <div className="details-loading">جاري تحميل الحجوزات...</div>;

  return (
    <div className="bookings-list-container">
      <div className="header">
        <h2>قائمة الحجوزات العامة</h2>
      </div>
      <div className="table-wrapper">
        <table className="bookings-table">
          <thead>
            <tr>
              <th>رقم الحجز</th>
              <th>نوع الحجز</th>
              <th>تاريخ الحجز</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking.id}>
                <td>{booking.id}</td>
                <td>{typeMap[booking.type] || booking.type}</td>
                <td>{new Date(booking.created_at).toLocaleDateString('ar-EG')}</td>
                <td>
                  <span className={`status-badge1 status-${booking.status.toLowerCase()}`}>
                    {statusMap[booking.status] || booking.status}
                  </span>
                </td>
                <td className="action-buttons">
                  <button className="action-btn details-btn" onClick={() => handleViewDetails(booking)}>
                    <FaEye /> عرض
                  </button>
                  {booking.status === 'rejected' || booking.status === 'approved'?(
                    <span className="status-processed">تمت المعالجة</span>
                  ):(
                    <>
                      <button className="action-btn btn-approve" onClick={() => processBookingStatus(booking.id, 'approved')}>
                        <FaCheck /> قبول
                      </button>
                      <button className="action-btn btn-reject" onClick={() => openRejectModal(booking.id)}>
                        <FaTimes /> رفض
                      </button>
                    </>
                  ) }
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {modal.isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>سبب رفض الحجز رقم {modal.bookingId}</h3>
            <textarea
              placeholder="اكتب سبب الرفض هنا (اختياري)..."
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
                onClick={() => processBookingStatus(modal.bookingId, 'rejected', modal.reason)}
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

export default BookingsList;