import React, { useState } from "react";
import { addDriver } from "../services/api";
import "./AddDriver.css"; 
import { useNavigate } from "react-router-dom";
import { FaUser, FaEnvelope, FaPhone, FaCar, FaIdCard, FaKey, FaMapMarkerAlt, FaCalendarAlt, FaMoneyCheckAlt, FaUniversity, FaShieldAlt, FaPlusCircle, FaRegSave } from "react-icons/fa";

export default function AddDriver() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "", email: "", phone: "", password: "", address: "", birth_date: "",
    national_id: "", car_model: "", car_plate_number: "", car_type: "",
    car_year: "", car_color: "", license_number: "", license_expiry: "",
    insurance_provider: "", insurance_policy_number: "", insurance_expiry: "",
    bank_name: "", bank_account: "", bank_iban: "",
  });
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setIsError(false);
    try {
      const res = await addDriver(formData);
      if (res.status) {
        setMessage("✅ تمت إضافة السائق بنجاح،  ...");
        setTimeout(() => navigate("/driverlist"), 1000);
      } else {
        setMessage(res.message || "❌ حدث خطأ أثناء الإضافة");
        setIsError(true);
      }
    } catch (err) {
      setMessage(err.message || "❌ حدث خطأ في الخادم، يرجى المحاولة لاحقاً");
      setIsError(true);
    }
  };

  const renderInput = (label, icon, type, name) => (
    <div className="input-wrapper">
      <input 
        type={type} 
        name={name} 
        id={name} 
        value={formData[name] || ""} 
        onChange={handleChange} 
        placeholder=" " 
        required 
      />
      <label htmlFor={name}>{label}</label>
      <span className="input-icon">{icon}</span>
    </div>
  );

  return (
    <div className="driver-form-container">
      <h2><FaPlusCircle /> إضافة سائق جديد</h2>
      <form onSubmit={handleSubmit} className="driver-form">
        
        <fieldset>
          <legend><FaUser /> البيانات الشخصية</legend>
          <div className="form-grid">
            {renderInput("الاسم الكامل", <FaUser />, "text", "name")}
            {renderInput("البريد الإلكتروني", <FaEnvelope />, "email", "email")}
            {renderInput("رقم الجوال", <FaPhone />, "tel", "phone")}
            {renderInput("كلمة المرور", <FaKey />, "password", "password")}
            {renderInput("العنوان", <FaMapMarkerAlt />, "text", "address")}
            {renderInput("تاريخ الميلاد", <FaCalendarAlt />, "date", "birth_date")}
            {renderInput("رقم الهوية", <FaIdCard />, "text", "national_id")}
          </div>
        </fieldset>

        <fieldset>
          <legend><FaCar /> بيانات السيارة</legend>
          <div className="form-grid">
            {renderInput("موديل السيارة", <FaCar />, "text", "car_model")}
            {renderInput("رقم اللوحة", <FaIdCard />, "text", "car_plate_number")}
            {renderInput("نوع السيارة", <FaCar />, "text", "car_type")}
            {renderInput("سنة الصنع", <FaCalendarAlt />, "text", "car_year")}
            {renderInput("لون السيارة", <FaCar />, "text", "car_color")}
          </div>
        </fieldset>

        <fieldset>
          <legend><FaShieldAlt /> الرخصة والتأمين</legend>
          <div className="form-grid">
            {renderInput("رقم الرخصة", <FaIdCard />, "text", "license_number")}
            {renderInput("تاريخ انتهاء الرخصة", <FaCalendarAlt />, "date", "license_expiry")}
            {renderInput("شركة التأمين", <FaCar />, "text", "insurance_provider")}
            {renderInput("رقم وثيقة التأمين", <FaIdCard />, "text", "insurance_policy_number")}
            {renderInput("تاريخ انتهاء التأمين", <FaCalendarAlt />, "date", "insurance_expiry")}
          </div>
        </fieldset>

        <fieldset>
          <legend><FaUniversity /> بيانات البنك</legend>
          <div className="form-grid">
            {renderInput("اسم البنك", <FaUniversity />, "text", "bank_name")}
            {renderInput("رقم الحساب", <FaMoneyCheckAlt />, "text", "bank_account")}
            {renderInput("رقم IBAN", <FaIdCard />, "text", "bank_iban")}
          </div>
        </fieldset>
        
        <button type="submit" className="submit-btn">
          <FaRegSave />
          إضافة السائق
        </button>
      </form>

      {message && (
        <p className={`message ${isError ? "error" : "success"}`}>
          {message}
        </p>
      )}
    </div>
  );
}