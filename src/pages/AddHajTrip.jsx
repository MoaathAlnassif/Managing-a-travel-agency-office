import React, { useState } from 'react';
import { addHajTrip } from '../services/api';
import './AddHajTrip.css'; 
import { useNavigate } from 'react-router-dom';

import { FaKaaba, FaPlaneDeparture, FaPlaneArrival, FaClock, FaMoneyBillWave, FaPlusCircle } from 'react-icons/fa';

const AddHajTrip = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    package_type: 'haj', 
    departure_date: '',
    return_date: '',
    takeoff_time: '',
    landing_time: '',
    total_price: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addHajTrip(form);
      alert('تمت إضافة الرحلة بنجاح');
      navigate('/haj-trips');
    } catch (error) {
      alert('فشل في إضافة الرحلة');
    }
  };

  return (
    <div className="add-haj-trip-container">
      <form onSubmit={handleSubmit} className="add-haj-trip-form">
        <h2 className="form-title">إضافة رحلة حج جديدة</h2>
        
        <label htmlFor="package_type"><FaKaaba /> نوع الباقة:</label>
        <select id="package_type" name="package_type" value={form.package_type} onChange={handleChange} required>
          <option value="haj">حج</option>
          <option value="umrah">عمرة</option>
        </select>
        
        <label htmlFor="departure_date"><FaPlaneDeparture /> تاريخ المغادرة:</label>
        <input id="departure_date" type="date" name="departure_date" value={form.departure_date} onChange={handleChange} required />
        
        <label htmlFor="return_date"><FaPlaneArrival /> تاريخ العودة:</label>
        <input id="return_date" type="date" name="return_date" value={form.return_date} onChange={handleChange} required />
        
        <label htmlFor="takeoff_time"><FaClock /> وقت الإقلاع:</label>
        <input id="takeoff_time" type="time" name="takeoff_time" value={form.takeoff_time} onChange={handleChange} required />
        
        <label htmlFor="landing_time"><FaClock /> وقت الهبوط:</label>
        <input id="landing_time" type="time" name="landing_time" value={form.landing_time} onChange={handleChange} required />
        
        <label htmlFor="total_price"><FaMoneyBillWave /> السعر الكلي:</label>
        <input id="total_price" type="number" name="total_price" step="0.01" value={form.total_price} onChange={handleChange} required />
        
        <button type="submit" className="submit-btn">
          إضافة الرحلة <FaPlusCircle />
        </button>
      </form>
    </div>
  );
};

export default AddHajTrip;