import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { FaKaaba, FaPlaneDeparture, FaPlaneArrival, FaClock, FaMoneyBillWave, FaArrowLeft } from 'react-icons/fa';
import { getHajTripById } from '../services/api';
import './HajTripDetails.css';

const HajTripDetails = () => {
  const { id } = useParams();
  const [trip, setTrip] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const data = await getHajTripById(id);
        setTrip(data.length > 0 ? data[0] : null);
      } catch (error) {
        console.error('Failed to fetch trip details:', error);
        alert('حدث خطأ أثناء جلب تفاصيل الرحلة.');
      } finally {
        setLoading(false);
      }
    };
    fetchTrip();
  }, [id]);

  if (loading) {
    return <div className="details-page-container"><p className="status-message">جاري تحميل التفاصيل...</p></div>;
  }

  if (!trip) {
    return <div className="details-page-container"><p className="status-message">لم يتم العثور على الرحلة.</p></div>;
  }

  return (
    <div className="details-page-container">
      <div className="details-card">
        <h2 className="details-title">تفاصيل رحلة الحج</h2>
        
        <div className="details-grid">
          <div className="detail-label"><FaKaaba /> نوع الباقة</div>
          <div className="detail-value">{trip.package_type === 'haj' ? 'حج' : 'عمرة'}</div>

          <div className="detail-label"><FaPlaneDeparture /> تاريخ المغادرة</div>
          <div className="detail-value">{new Date(trip.departure_date).toLocaleDateString('ar-EG')}</div>

          <div className="detail-label"><FaPlaneArrival /> تاريخ العودة</div>
          <div className="detail-value">{new Date(trip.return_date).toLocaleDateString('ar-EG')}</div>
          
          <div className="detail-label"><FaClock /> وقت الإقلاع</div>
          <div className="detail-value">{new Date(trip.takeoff_time).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
          
          <div className="detail-label"><FaClock /> وقت الهبوط</div>
          <div className="detail-value">{new Date(trip.landing_time).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</div>
          
          <div className="detail-label"><FaMoneyBillWave /> السعر الكلي</div>
          <div className="detail-value">{parseFloat(trip.total_price).toFixed(2)} ريال</div>
        </div>

        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft />
          الرجوع للقائمة
        </button>
      </div>
    </div>
  );
};

export default HajTripDetails;