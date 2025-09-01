import React, { useEffect, useState } from "react";
import { getAllVisas, updateVisaById } from "../services/api";
import { useParams, useNavigate } from "react-router-dom";
import "./EditVisa.css"; 

import { FaGlobe, FaPassport, FaMoneyBillWave, FaSyncAlt } from 'react-icons/fa';

const EditVisa = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visa, setVisa] = useState({
    country: "",
    visa_type: "",
    Total_cost: ""
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVisa = async () => {
      try {
        const visas = await getAllVisas();
        const selectedVisa = visas.find((v) => v.id === parseInt(id));
        if (selectedVisa) {
          setVisa({
            country: selectedVisa.country,
            visa_type: selectedVisa.visa_type,
            Total_cost: selectedVisa.Total_cost
          });
        } else {
          alert("التأشيرة غير موجودة.");
          navigate("/visas");
        }
      } catch (error) {
        alert("حدث خطأ أثناء جلب بيانات التأشيرة.");
      } finally {
        setLoading(false);
      }
    };

    fetchVisa();
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setVisa((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateVisaById(id, visa);
      alert("تم تحديث التأشيرة بنجاح.");
      navigate("/visas");
    } catch (error) {
      alert("فشل في تحديث التأشيرة.");
    }
  };

  if (loading) {
    return <div className="edit-visa-loading">جاري تحميل البيانات...</div>;
  }

  return (
    <div className="edit-visa-container">
      <form onSubmit={handleSubmit} className="edit-visa-form">
        <h2 className="form-title">تعديل التأشيرة</h2>

        <label htmlFor="country"><FaGlobe /> الدولة</label>
        <input
          id="country"
          type="text"
          name="country"
          value={visa.country}
          onChange={handleChange}
          required
        />

        <label htmlFor="visa_type"><FaPassport /> نوع التأشيرة</label>
        <input
          id="visa_type"
          type="text"
          name="visa_type"
          value={visa.visa_type}
          onChange={handleChange}
          required
        />
        
        <label htmlFor="Total_cost"><FaMoneyBillWave /> التكلفة الكلية</label>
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
          تحديث <FaSyncAlt />
        </button>
      </form>
    </div>
  );
};

export default EditVisa;