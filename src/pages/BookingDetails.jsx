
import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getBookingById } from '../services/api';
import './BookingDetails.css';
import { FaArrowRight } from 'react-icons/fa'; 

const BookingDetails = () => {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchBooking = async () => {
      try {
        setLoading(true);
        const response = await getBookingById(id);
        setBooking(response); 
      } catch (error) {
        console.error('Failed to fetch booking details:', error);
        alert('حدث خطأ أثناء جلب تفاصيل الحجز.');
      } finally {
        setLoading(false);
      }
    };

    fetchBooking();
  }, [id]);

  const translateBookingType = (type) => {
    const types = {
      haj: 'حج',
      visa: 'تأشيرة',
      passport: 'جواز سفر',
    };
    return types[type] || type;
  };

  if (loading) {
    return (
      <div className="booking-details-page">
        <p className="loading-message">جاري تحميل التفاصيل...</p>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="booking-details-page">
        <p className="error-message">لم يتم العثور على الحجز المطلوب.</p>
      </div>
    );
  }

  return (
    <div className="booking-details-page">
      <div className="details-card">
        <div className="details-card-header">
          <h2>تفاصيل الحجز</h2>
        </div>

        <div className="details-grid">
          <div className="detail-item">
            <span className="label">رقم الحجز</span>
            <span className="value">{booking.id}</span>
          </div>
          <div className="detail-item">
            <span className="label">اسم المستخدم</span>
            <span className="value">{booking.user?.name || booking.user_name || 'غير متوفر'}</span>
          </div>
          <div className="detail-item">
            <span className="label">نوع الحجز</span>
            <span className="value">{translateBookingType(booking.type)}</span>
          </div>
          <div className="detail-item">
            <span className="label">الحالة</span>
            <span className="value">{booking.status}</span>
          </div>
          <div className="detail-item">
            <span className="label">السعر</span>
            <span className="value">{booking.price} ريال</span>
          </div>
          <div className="detail-item">
            <span className="label">تاريخ الإنشاء</span>
            <span className="value">{new Date(booking.created_at).toLocaleDateString('ar-EG')}</span>
          </div>
          <div className="detail-item">
            <span className="label">تاريخ آخر تحديث</span>
            <span className="value">{new Date(booking.updated_at).toLocaleDateString('ar-EG')}</span>
          </div>
        </div>

        <button className="back-button" onClick={() => navigate(-1)}>
          الرجوع للقائمة
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
};

export default BookingDetails;