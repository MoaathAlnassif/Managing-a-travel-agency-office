import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getVisaById } from '../services/api';
import './VisaDetails.css'; 

import { FaIdCard, FaGlobe, FaPassport, FaMoneyBillWave, FaCalendarAlt, FaUser, FaArrowLeft } from 'react-icons/fa';

const VisaDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [visa, setVisa] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchVisa = async () => {
      try {
        const data = await getVisaById(id);
        setVisa(data);
      } catch (error) {
        alert('حدث خطأ أثناء جلب بيانات التأشيرة.');
        navigate('/visas');
      } finally {
        setLoading(false);
      }
    };

    fetchVisa();
  }, [id, navigate]);

  const formatDate = (dateString) => {
    if (!dateString) return 'غير متوفر';
    return new Date(dateString).toLocaleString('ar-EG-u-nu-latn', {
      year: 'numeric', month: '2-digit', day: '2-digit',
      hour: '2-digit', minute: '2-digit'
    });
  };

  if (loading) {
    return <div className="details-loading">جاري تحميل البيانات...</div>;
  }

  if (!visa) {
    return <div className="details-loading">لم يتم العثور على التأشيرة.</div>;
  }

  return (
    <div className="visa-details-container">
      <div className="details-card">
        <h2 className="details-title">تفاصيل التأشيرة</h2>
        
        <div className="details-grid">
          <div className="detail-label"><FaIdCard /> رقم التأشيرة</div>
          <div className="detail-value">{visa.id}</div>

          <div className="detail-label"><FaGlobe /> الدولة</div>
          <div className="detail-value">{visa.country}</div>

          <div className="detail-label"><FaPassport /> نوع التأشيرة</div>
          <div className="detail-value">{visa.visa_type}</div>

          <div className="detail-label"><FaMoneyBillWave /> التكلفة الكلية</div>
          <div className="detail-value">{parseFloat(visa.Total_cost).toFixed(2)} ريال</div>

          <div className="detail-label"><FaCalendarAlt /> تاريخ الإضافة</div>
          <div className="detail-value">{formatDate(visa.created_at)}</div>

          <div className="detail-label"><FaCalendarAlt /> تاريخ التحديث</div>
          <div className="detail-value">{formatDate(visa.updated_at)}</div>

          <div className="detail-label"><FaUser /> المستخدم</div>
          <div className="detail-value">{visa.user ? visa.user.name : 'غير متوفر'}</div>
        </div>

        <button className="back-button" onClick={() => navigate('/visas')}>
          <FaArrowLeft /> العودة إلى القائمة
        </button>
      </div>
    </div>
  );
};

export default VisaDetails;