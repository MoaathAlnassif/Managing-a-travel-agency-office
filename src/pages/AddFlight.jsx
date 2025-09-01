import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { createFlight, getAirports } from "../services/api";
import "./AddFlight.css"; 
import { FaHashtag, FaMapMarkerAlt, FaCalendarAlt, FaMoneyBillWave, FaChair, FaPlusCircle ,FaStream} from 'react-icons/fa';

const AddFlight = () => {
  const navigate = useNavigate();
  const [airports, setAirports] = useState([]);
  const [flight, setFlight] = useState({
    flight_number: "",
    departure_airport_id: "",
    arrival_airport_id: "",
    departure_time: "",
    arrival_time: "",
    price: "",
    available_seats: "",
    status:"scheduled"
  });

  useEffect(() => {
    const fetchAirports = async () => {
      try {
        const data = await getAirports();
        if (data.status) {
          setAirports(data.airports);
        }
      } catch (err) {
        console.error("خطأ في جلب المطارات", err);
      }
    };
    fetchAirports();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFlight((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await createFlight(flight);
      alert("تمت إضافة الرحلة بنجاح.");
      navigate("/flights");
    } catch (error) {
      if (error.response?.data?.errors) {
        const messages = Object.values(error.response.data.errors).flat().join("\n");
        alert("فشل في إضافة الرحلة:\n" + messages);
      } else {
        alert("حدث خطأ أثناء إضافة الرحلة.");
      }
    }
  };

  return (
    <div className="add-flight-container">
      <form onSubmit={handleSubmit} className="add-flight-form">
        <h2 className="form-title">إضافة رحلة جديدة</h2>
        
        <label htmlFor="flight_number"><FaHashtag /> رقم الرحلة:</label>
        <input id="flight_number" type="text" name="flight_number" value={flight.flight_number} onChange={handleChange} required />

        <label htmlFor="departure_airport_id"><FaMapMarkerAlt /> من مطار :</label>
        <select id="departure_airport_id" name="departure_airport_id" value={flight.departure_airport_id} onChange={handleChange} required>
          <option value="">اختر المطار</option>
          {airports.map((airport) => (
            <option key={airport.id} value={airport.id}>
              {airport.name} ({airport.iata_code}) - {airport.city}, {airport.country}
            </option>
          ))}
        </select>

        <label htmlFor="arrival_airport_id"><FaMapMarkerAlt /> إلى مطار :</label>
        <select id="arrival_airport_id" name="arrival_airport_id" value={flight.arrival_airport_id} onChange={handleChange} required>
          <option value="">اختر المطار</option>
          {airports.map((airport) => (
            <option key={airport.id} value={airport.id}>
              {airport.name} ({airport.iata_code}) - {airport.city}, {airport.country}
            </option>
          ))}
        </select>

        <label htmlFor="departure_time"><FaCalendarAlt /> وقت المغادرة:</label>
        <input id="departure_time" type="datetime-local" name="departure_time" value={flight.departure_time} onChange={handleChange} required />

        <label htmlFor="arrival_time"><FaCalendarAlt /> وقت الوصول:</label>
        <input id="arrival_time" type="datetime-local" name="arrival_time" value={flight.arrival_time} onChange={handleChange} required />

        <label htmlFor="price"><FaMoneyBillWave /> السعر:</label>
        <input id="price" type="number" name="price" step="0.01" value={flight.price} onChange={handleChange} required />

        <label htmlFor="available_seats"><FaChair /> عدد المقاعد:</label>
        <input id="available_seats" type="number" name="available_seats" value={flight.available_seats} onChange={handleChange} required />

        <label htmlFor="status"><FaStream /> الحالة:</label>
        <input id="status" type="text" name="status" value={flight.status} onChange={handleChange} required />

        <button type="submit" className="submit-btn">
          إضافة الرحلة <FaPlusCircle />
        </button>
      </form>
    </div>
  );
};

export default AddFlight;
