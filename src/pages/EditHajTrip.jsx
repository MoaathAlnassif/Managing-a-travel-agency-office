import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getAllHajTrips, updateHajTrip } from '../services/api';
import './EditHajTrip.css';

import { FaKaaba, FaPlaneDeparture, FaPlaneArrival, FaClock, FaMoneyBillWave, FaSyncAlt } from 'react-icons/fa';

const EditHajTrip = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    package_type: 'haj',
    departure_date: '',
    return_date: '',
    takeoff_time: '',
    landing_time: '',
    total_price: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHajTrip = async () => {
      try {
        const hajTrips = await getAllHajTrips(); 
        const selectedHajTrip = hajTrips.find((f) => f.id === parseInt(id));

        if (selectedHajTrip) {
          setForm({
            package_type: selectedHajTrip.package_type,
            departure_date: new Date(selectedHajTrip.departure_date).toISOString().split('T')[0],
            return_date: new Date(selectedHajTrip.return_date).toISOString().split('T')[0],
            takeoff_time: new Date(selectedHajTrip.takeoff_time).toTimeString().slice(0, 5),
            landing_time: new Date(selectedHajTrip.landing_time).toTimeString().slice(0, 5),
            total_price: parseFloat(selectedHajTrip.total_price),
          });
        } else {
          alert("الرحلة غير موجودة.");
          navigate("/haj-trips");
        }
      } catch (error) {
        alert("حدث خطأ أثناء جلب بيانات الرحلة.");
      } finally {
        setLoading(false);
      }
    };

    fetchHajTrip();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prevForm) => ({
      ...prevForm,
      [name]: name === 'total_price' ? parseFloat(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateHajTrip(id, form);
      alert('تم تحديث الرحلة بنجاح');
      navigate('/haj-trips');
    } catch (error) {
      alert('فشل في تحديث الرحلة');
    }
  };

  if (loading) {
    return <div className="edit-trip-loading">جاري تحميل البيانات...</div>;
  }

  return (
    <div className="edit-haj-trip-container">
      <form onSubmit={handleSubmit} className="edit-haj-trip-form">
        <h2 className="form-title">تعديل رحلة الحج</h2>

        <label htmlFor="package_type"><FaKaaba /> نوع الباقة</label>
        <select id="package_type" name="package_type" value={form.package_type} onChange={handleChange} required>
          <option value="haj">حج</option>
          <option value="umrah">عمرة</option>
        </select>

        <label htmlFor="departure_date"><FaPlaneDeparture /> تاريخ المغادرة</label>
        <input id="departure_date" type="date" name="departure_date" value={form.departure_date} onChange={handleChange} required />

        <label htmlFor="return_date"><FaPlaneArrival /> تاريخ العودة</label>
        <input id="return_date" type="date" name="return_date" value={form.return_date} onChange={handleChange} required />

        <label htmlFor="takeoff_time"><FaClock /> وقت الإقلاع</label>
        <input id="takeoff_time" type="time" name="takeoff_time" value={form.takeoff_time} onChange={handleChange} required />

        <label htmlFor="landing_time"><FaClock /> وقت الهبوط</label>
        <input id="landing_time" type="time" name="landing_time" value={form.landing_time} onChange={handleChange} required />

        <label htmlFor="total_price"><FaMoneyBillWave /> السعر الكلي</label>
        <input id="total_price" type="number" name="total_price" step="0.01" value={form.total_price} onChange={handleChange} required />

        <button type="submit" className="update-button">
          تحديث <FaSyncAlt />
        </button>
      </form>
    </div>
  );
};

export default EditHajTrip;