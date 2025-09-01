import React, { useEffect, useState } from "react";
import { getAllFlights, deleteFlightById } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./FlightList.css"; 

import { FaPlus, FaEdit, FaTrashAlt, FaEye } from 'react-icons/fa';

const FlightList = () => {
  const [flights, setFlights] = useState([]);
  const navigate = useNavigate();

  const fetchFlights = async () => {
    try {
      const data = await getAllFlights();
      setFlights(data);
    } catch (error) {
      alert("فشل في جلب الرحلات.");
    }
  };

  useEffect(() => {
    fetchFlights();
  }, []);

  const handleDelete = async (id) => {
    const confirm = window.confirm("هل أنت متأكد من حذف هذه الرحلة؟");
    if (!confirm) return;

    try {
      await deleteFlightById(id);
      setFlights((prev) => prev.filter((flight) => flight.id !== id));
      alert("تم حذف الرحلة بنجاح.");
    } catch (error) {
      alert("فشل في حذف الرحلة.");
    }
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '';
    return new Date(dateTimeString).toLocaleString('ar-EG-u-nu-latn', {
      year: '2-digit', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="flight-list-container">
      <div className="header">
        <h2>رحلات الطيران</h2>
        <button className="add-flight-btn" onClick={() => navigate("/add-flight")}>
          <FaPlus /> إضافة رحلة جديدة
        </button>
      </div>
      <div className="table-wrapper">
        <table className="flight-table">
          <thead>
            <tr>
              <th>رقم الرحلة</th>
              <th>من مطار</th>
              <th>الى مطار</th>
              <th>من</th>
              <th>إلى</th>
              <th>موعد الانطلاق</th>
              <th>موعد الوصول</th>
              <th>السعر</th>
              <th>المقاعد المتاحة</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {flights.map((flight) => (
              <tr key={flight.id}>
                <td>{flight.flight_number}</td>
                <td>{flight.departure_airport.name}</td>
                <td>{flight.arrival_airport.name}</td>
                <td>{flight.departure_airport.city}</td>
                <td>{flight.arrival_airport.city}</td>
                <td>{formatDateTime(flight.departure_time)}</td>
                <td>{formatDateTime(flight.arrival_time)}</td>
                <td>{parseFloat(flight.price).toFixed(2)} ريال</td>
                <td>{flight.available_seats}</td>
                <td>
                  <div className="action-buttons">
                    <div className="top-buttons">
                      <button className="edit-btn" onClick={() => navigate(`/edit-flight/${flight.id}`)}>
                        <FaEdit /> تعديل
                      </button>
                      <button className="delete-btn" onClick={() => handleDelete(flight.id)}>
                        <FaTrashAlt /> حذف
                      </button>
                    </div>
                    <button className="details-btn" onClick={() => navigate(`/flight/${flight.id}`)}>
                      <FaEye /> عرض التفاصيل
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default FlightList;