import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from 'react-router-dom';
import { getFlightById } from "../services/api";
import "./FlightDetails.css"; 

import { FaHashtag, FaPlaneDeparture, FaPlaneArrival, FaMoneyBillWave, FaChair, FaCalendarAlt, FaArrowLeft } from 'react-icons/fa';

const FlightDetails = () => {
  const { id } = useParams();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const data = await getFlightById(id);
        setFlight(data);
      } catch (error) {
        alert("فشل في جلب تفاصيل الرحلة.");
      } finally {
        setLoading(false);
      }
    };

    fetchFlight();
  }, [id]);

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'غير متوفر';
    return new Date(dateTimeString).toLocaleString('ar-EG-u-nu-latn', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) return <div className="details-loading">جاري التحميل...</div>;
  if (!flight) return <div className="details-loading">الرحلة غير موجودة.</div>;

  return (
    <div className="flight-details-container">
      <div className="details-card">
        <h2 className="details-title">تفاصيل الرحلة</h2>
        
        <div className="details-grid">
          <div className="detail-label"><FaHashtag /> رقم الرحلة</div>
          <div className="detail-value">{flight.flight_number}</div>

          <div className="detail-label"><FaPlaneDeparture /> من مطار </div>
          <div className="detail-value">{flight.departure_airport.name}</div>

          <div className="detail-label"><FaPlaneArrival /> الى مطار </div>
          <div className="detail-value">{flight.arrival_airport.name}</div>

          <div className="detail-label"><FaPlaneDeparture /> من  </div>
          <div className="detail-value">{flight.departure_airport.city}</div>

          <div className="detail-label"><FaPlaneArrival /> الى  </div>
          <div className="detail-value">{flight.arrival_airport.city}</div>

          <div className="detail-label"><FaCalendarAlt /> موعد الانطلاق</div>
          <div className="detail-value">{formatDateTime(flight.departure_time)}</div>

          <div className="detail-label"><FaCalendarAlt /> موعد الوصول</div>
          <div className="detail-value">{formatDateTime(flight.arrival_time)}</div>

          <div className="detail-label"><FaMoneyBillWave /> السعر</div>
          <div className="detail-value">{parseFloat(flight.price).toFixed(2)} ريال</div>

          <div className="detail-label"><FaChair /> المقاعد المتاحة</div>
          <div className="detail-value">{flight.available_seats}</div>

          <div className="detail-label"><FaCalendarAlt /> تاريخ الإنشاء</div>
          <div className="detail-value">{formatDateTime(flight.created_at)}</div>

          <div className="detail-label"><FaCalendarAlt /> آخر تحديث</div>
          <div className="detail-value">{formatDateTime(flight.updated_at)}</div>
        </div>

        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft /> الرجوع للقائمة
        </button>
      </div>
    </div>
  );
};

export default FlightDetails;