import React from 'react';
import { NavLink ,useNavigate} from 'react-router-dom';
import { 
  FaShieldAlt, 
  FaUsers, 
  FaCalendarCheck, 
  FaFileContract, 
  FaPassport, 
  FaTicketAlt, 
  FaKaaba, 
  FaPlane, 
  FaCcVisa, 
  FaRoute, 
  FaChartBar,
  FaSignOutAlt
} from "react-icons/fa";

import './Sidebar.css'; 

const Sidebar = () => {
const navigate = useNavigate();
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2 className="sidebar-title">
          <FaShieldAlt className="fa-shield-alt" />
          <span>لوحة التحكم</span>
        </h2>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/userlist" activeClassName="active">
          <FaUsers /> <span>ادارة المستخدمين</span>
        </NavLink>
        <NavLink to="/driverlist" activeClassName="active">
          <FaUsers /> <span>ادارة السائقين</span>
        </NavLink>
        <NavLink to="/reservations" activeClassName="active">
          <FaCalendarCheck /> <span>ادارة الحجوزات</span>
        </NavLink>
        <NavLink to="/visa-requests" activeClassName="active">
          <FaFileContract /> <span>ادارة طلبات التاشيرات</span>
        </NavLink>
        <NavLink to="/passports" activeClassName="active">
          <FaPassport /> <span>ادارة جوازات السفر</span>
        </NavLink>
        <NavLink to="/tickets" activeClassName="active">
          <FaTicketAlt /> <span>ادارة التذاكر</span>
        </NavLink>
        <NavLink to="/haj-bookings" activeClassName="active">
          <FaKaaba /> <span>ادارة حجوزات الحج</span>
        </NavLink>
        <NavLink to="/flights" activeClassName="active">
          <FaPlane /> <span>ادارة رحلات الطيران</span>
        </NavLink>
        <NavLink to="/visas" activeClassName="active">
          <FaCcVisa /> <span>ادارة التاشيرات</span>
        </NavLink>
        <NavLink to="/haj-trips" activeClassName="active">
          <FaRoute /> <span>ادارة رحلات الحج والعمرة</span>
        </NavLink>
        <NavLink to="/reports" activeClassName="active">
          <FaChartBar /> <span>التقارير</span>
        </NavLink>
      </nav>

      <div className="sidebar-footer">
        <button className="logout-button" onClick={() => navigate("/")}>
          <FaSignOutAlt />
          <span>تسجيل الخروج</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;