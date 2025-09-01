// pages/HajTripsList.js

import React, { useEffect, useState } from 'react';
import { useNavigate } from "react-router-dom";
import { FaPlus, FaEdit, FaTrash, FaEye } from 'react-icons/fa';

import { getAllHajTrips, deleteHajTrip } from '../services/api';
import './HajTripsList.css'; 

const HajTripsList = () => {
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchTrips = async () => {
      try {
        const data = await getAllHajTrips();
        setTrips(data);
      } catch (error) {
        alert('حدث خطأ أثناء جلب رحلات الحج.');
      } finally {
        setLoading(false);
      }
    };

    fetchTrips();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("هل أنت متأكد من حذف هذه الرحلة؟");
    if (!confirmDelete) return;
  
    try {
      await deleteHajTrip(id);
      setTrips((prevTrips) => prevTrips.filter((trip) => trip.id !== id));
      alert("تم حذف الرحلة بنجاح.");
    } catch (error) {
      alert("فشل في حذف الرحلة.");
    }
  };

  return (
    <div className="haj-trips-container">
      <div className="page-header">
        <h2>رحلات الحج والعمرة</h2>
        <button className="add-button" onClick={() => navigate('/add-haj-trip')}>
          <FaPlus />
          إضافة رحلة جديدة
        </button>
      </div>

      {loading ? (
        <p className="loading-message">جاري تحميل البيانات...</p>
      ) : (
        <table className="haj-trips-table">
          <thead>
            <tr>
              <th>نوع الباقة</th>
              <th>السعر الكلي</th>
              <th>تاريخ المغادرة</th>
              <th>تاريخ العودة</th>
              <th>وقت الإقلاع</th>
              <th>وقت الهبوط</th>
              <th>تاريخ الإضافة</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {trips.map((trip) => (
              <tr key={trip.id}>
                <td>{trip.package_type}</td>
                <td>{parseFloat(trip.total_price).toFixed(2)} ريال</td>
                <td>{new Date(trip.departure_date).toLocaleDateString('ar-EG')}</td>
                <td>{new Date(trip.return_date).toLocaleDateString('ar-EG')}</td>
                <td>{new Date(trip.takeoff_time).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</td>
                <td>{new Date(trip.landing_time).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</td>
                <td>{new Date(trip.created_at).toLocaleString('ar-EG')}</td>
                <td>
                  <div className="actions-cell">
                    <button className="action-button edit-btn" onClick={() => navigate(`/updatetrip/${trip.id}`)}>
                      <FaEdit /> تعديل
                    </button>
                    <button className="action-button delete-btn" onClick={() => handleDelete(trip.id)}>
                      <FaTrash /> حذف
                    </button>
                    <button className="action-button details-btn" onClick={() => navigate(`/haj-trips/${trip.id}`)}>
                      <FaEye /> تفاصيل
                    </button>
                  </div>
                 </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default HajTripsList;