import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addVisa } from "../services/api";
import "./AddVisa.css"; 

import { FaPassport, FaGlobe, FaMoneyBillWave, FaPlusCircle } from 'react-icons/fa';

const AddVisa = () => {
  const navigate = useNavigate();
  const [visa, setVisa] = useState({
    visa_type: "",
    country: "",
    Total_cost: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVisa((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addVisa(visa);
      alert("تمت إضافة التأشيرة بنجاح.");
      navigate("/visas");
    } catch (error) {
      alert("فشل في إضافة التأشيرة.");
    }
  };

  return (
    <div className="add-visa-container">
      <form onSubmit={handleSubmit} className="add-visa-form">
        <h2 className="form-title">إضافة تأشيرة جديدة</h2>
        
        <label htmlFor="visa_type"><FaPassport /> نوع التأشيرة:</label>
        <input
          id="visa_type"
          type="text"
          name="visa_type"
          value={visa.visa_type}
          onChange={handleChange}
          required
        />
        
        <label htmlFor="country"><FaGlobe /> الدولة:</label>
        <input
          id="country"
          type="text"
          name="country"
          value={visa.country}
          onChange={handleChange}
          required
        />
        
        <label htmlFor="Total_cost"><FaMoneyBillWave /> التكلفة الإجمالية:</label>
        <input
          id="Total_cost"
          type="number"
          name="Total_cost"
          step="0.01"
          value={visa.Total_cost}
          onChange={handleChange}
          required
        />
        
        <button type="submit" className="submit-btn">
          إضافة التأشيرة <FaPlusCircle />
        </button>
      </form>
    </div>
  );
};

export default AddVisa;