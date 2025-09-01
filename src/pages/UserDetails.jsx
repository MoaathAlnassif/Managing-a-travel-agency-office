import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchUserById, setAuthToken } from '../services/api';
import './UserDetails.css'; 

import { FaUser, FaEnvelope, FaPhone, FaBirthdayCake, FaUserTag, FaPassport, FaCcVisa, FaKaaba, FaTicketAlt, FaArrowLeft } from 'react-icons/fa';

const UserDetails = () => {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    if (!userId) {
      setError('لم يتم توفير معرف المستخدم');
      setLoading(false);
      return;
    }

    const token = localStorage.getItem('admin_token');
    if (token) {
      setAuthToken(token);
    }

    const getUser = async () => {
      try {
        const data = await fetchUserById(userId);
        if (data && data.id) {
          setUser(data);
        } else {
          setError('لم يتم العثور على بيانات المستخدم');
        }
      } catch (err) {
        setError(err.message || 'حدث خطأ أثناء تحميل البيانات');
      } finally {
        setLoading(false);
      }
    };

    getUser();
  }, [userId]);

  if (loading) return <p className="loading-text">جارٍ التحميل...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!user) return <p className="error-text">لا توجد بيانات لعرضها</p>;

  return (
    <div className="user-details-container">
      <div className="details-card">
        <h2 className="details-title">تفاصيل المستخدم</h2>
        
        <div className="details-grid">
          <div className="detail-label"><FaUser /> الاسم</div>
          <div className="detail-value">{user.name}</div>

          <div className="detail-label"><FaEnvelope /> البريد الإلكتروني</div>
          <div className="detail-value">{user.email}</div>

          <div className="detail-label"><FaPhone /> رقم الهاتف</div>
          <div className="detail-value">{user.phone}</div>

          <div className="detail-label"><FaBirthdayCake /> العمر</div>
          <div className="detail-value">{user.age}</div>

          <div className="detail-label"><FaUserTag /> الدور</div>
          <div className="detail-value">{user.role}</div>

          <div className="detail-label"><FaPassport /> جوازات السفر</div>
          <div className="detail-value">{user.passport_requests?.length || 0}</div>

          <div className="detail-label"><FaCcVisa /> طلبات التأشيرة</div>
          <div className="detail-value">{user.visas_bookings?.length || 0}</div>

          <div className="detail-label"><FaKaaba /> طلبات الحج</div>
          <div className="detail-value">{user.haj_requests?.length || 0}</div>

          <div className="detail-label"><FaTicketAlt /> طلبات التذاكر</div>
          <div className="detail-value">{user.ticket_requests?.length || 0}</div>
        </div>

        <button className="back-button" onClick={() => navigate(-1)}>
          <FaArrowLeft /> الرجوع للقائمة
        </button>
      </div>
    </div>
  );
};

export default UserDetails;