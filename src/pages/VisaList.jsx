import React, { useEffect, useState } from "react";
import { getAllVisas, deleteVisaById } from "../services/api";
import { useNavigate } from "react-router-dom";
import "./VisaList.css"; 

import { FaPlus, FaEdit, FaTrashAlt, FaEye } from 'react-icons/fa';

const VisaList = () => {
  const [visas, setVisas] = useState([]);
  const navigate = useNavigate();

  const fetchVisas = async () => {
    try {
      const data = await getAllVisas();
      setVisas(data);
    } catch (error) {
      alert("فشل في جلب التأشيرات.");
    }
  };

  useEffect(() => {
    fetchVisas();
  }, []);

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("هل أنت متأكد من حذف هذه التأشيرة؟");
    if (!confirmDelete) return;

    try {
      await deleteVisaById(id);
      setVisas((prevVisas) => prevVisas.filter((visa) => visa.id !== id));
      alert("تم حذف التأشيرة بنجاح.");
    } catch (error) {
      alert("فشل في حذف التأشيرة.");
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleString('ar-EG-u-nu-latn', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  };

  return (
    <div className="visa-list-container">
      <div className="header">
        <h2>جميع التأشيرات</h2>
        <button className="add-btn" onClick={() => navigate("/addvisa")}>
          <FaPlus /> إضافة تأشيرة جديدة
        </button>
      </div>
      <div className="table-wrapper">
        <table className="visa-table">
          <thead>
            <tr>
              <th>الدولة</th>
              <th>نوع التأشيرة</th>
              <th>التكلفة الكلية</th>
              <th>تاريخ الإضافة</th>
              <th>إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {visas.map((visa) => (
              <tr key={visa.id}>
                <td>{visa.country}</td>
                <td>{visa.visa_type}</td>
                <td>{parseFloat(visa.Total_cost).toFixed(2)} ريال</td>
                <td>{formatDate(visa.created_at)}</td>
                <td>
                  <div className="action-buttons">
                    <button className="details-btn" onClick={() => navigate(`/visadetails/${visa.id}`)}>
                       <FaEye /> تفاصيل
                    </button>
                    <button className="edit-btn" onClick={() => navigate(`/updatevisa/${visa.id}`)}>
                       <FaEdit /> تعديل
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(visa.id)}>
                       <FaTrashAlt /> حذف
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

export default VisaList;