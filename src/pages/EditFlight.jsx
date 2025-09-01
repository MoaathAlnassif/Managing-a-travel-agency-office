import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getFlightById, updateFlight, getAirports } from '../services/api'; 
import './EditFlight.css'; 

import { FaHashtag, FaPlane, FaPlaneDeparture, FaPlaneArrival, FaCalendarAlt, FaMoneyBillWave, FaChair, FaSyncAlt } from 'react-icons/fa';

const EditFlight = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    flight_number: '',
    departure_airport_id: '',
    arrival_airport_id: '',
    status: '',
    departure_time: '',
    arrival_time: '',
    price: '',
    available_seats: '',
  });
  const [loading, setLoading] = useState(true);
  const [airports, setAirports] = useState([]);

  const formatForDateTimeLocal = (isoString) => {
    if (!isoString) return '';
    const date = new Date(isoString);
    const timezoneOffset = date.getTimezoneOffset() * 60000;
    const localISOTime = new Date(date.getTime() - timezoneOffset).toISOString().slice(0, 16);
    return localISOTime;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // جلب بيانات الرحلة
        const data = await getFlightById(id);
        if (data) {
          setForm({
            flight_number: data.flight_number,
            departure_airport_id: data.departure_airport_id,
            arrival_airport_id: data.arrival_airport_id,
            status: data.status,
            departure_time: formatForDateTimeLocal(data.departure_time),
            arrival_time: formatForDateTimeLocal(data.arrival_time),
            price: data.price,
            available_seats: data.available_seats,
          });
        } else {
          alert("الرحلة غير موجودة.");
          navigate("/flights");
          return;
        }

        // جلب قائمة المطارات
        const airportsData = await getAirports();
       if (airportsData.status) {
          setAirports(airportsData.airports);
        }
      } catch (error) {
        alert("حدث خطأ أثناء جلب البيانات.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateFlight(id, form);
      alert("تم تحديث الرحلة بنجاح.");
      navigate("/flights");
    } catch (error) {
      alert("فشل في تحديث الرحلة.");
    }
  };

  if (loading) return <div className="edit-flight-loading">جاري تحميل البيانات...</div>;

  return (
    <div className="edit-flight-container">
      <form onSubmit={handleSubmit} className="edit-flight-form">
        <h2 className="form-title">تعديل الرحلة</h2>
        
        <label htmlFor="flight_number"><FaHashtag /> رقم الرحلة</label>
        <input id="flight_number" type="text" name="flight_number" value={form.flight_number} onChange={handleChange} required />

        <label htmlFor="departure_airport_id"><FaPlane /> من مطار</label>
        <select
          id="departure_airport_id"
          name="departure_airport_id"
          value={form.departure_airport_id}
          onChange={handleChange}
          required
        >
          <option value="">اختر المطار</option>
          {airports.map((airport) => (
            <option key={airport.id} value={airport.id}>
              {airport.name} ({airport.iata_code}) - {airport.city}, {airport.country}
            </option>
          ))}
        </select>

        <label htmlFor="arrival_airport_id"><FaPlaneDeparture /> إلى مطار</label>
        <select
          id="arrival_airport_id"
          name="arrival_airport_id"
          value={form.arrival_airport_id}
          onChange={handleChange}
          required
        >
          <option value="">اختر المطار</option>
          {airports.map((airport) => (
            <option key={airport.id} value={airport.id}>
              {airport.name} ({airport.iata_code}) - {airport.city}, {airport.country}
            </option>
          ))}
        </select>
        
        <label htmlFor="status"><FaPlaneArrival /> الحالة</label>
        <input id="status" type="text" name="status" value={form.status} onChange={handleChange} required />

        <label htmlFor="departure_time"><FaCalendarAlt /> وقت المغادرة</label>
        <input id="departure_time" type="datetime-local" name="departure_time" value={form.departure_time} onChange={handleChange} required />

        <label htmlFor="arrival_time"><FaCalendarAlt /> وقت الوصول</label>
        <input id="arrival_time" type="datetime-local" name="arrival_time" value={form.arrival_time} onChange={handleChange} required />

        <label htmlFor="price"><FaMoneyBillWave /> السعر</label>
        <input id="price" type="number" name="price" step="0.01" value={form.price} onChange={handleChange} required />

        <label htmlFor="available_seats"><FaChair /> عدد المقاعد</label>
        <input id="available_seats" type="number" name="available_seats" value={form.available_seats} onChange={handleChange} required />

        <button type="submit" className="submit-btn">
          تحديث الرحلة <FaSyncAlt />
        </button>
      </form>
    </div>
  );
};

export default EditFlight;
