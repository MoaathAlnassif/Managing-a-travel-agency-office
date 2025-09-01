import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { getAllDrivers, setAuthToken } from '../services/api';
import './DriverList.css';
import { FaPlus } from 'react-icons/fa';

const DriversList = () => {
  const [Drivers, setDrivers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      setAuthToken(token);
    }

    const getDrivers = async () => {
      try {
        const data = await getAllDrivers();
        setDrivers(data);
      } catch (err) {
        setError(err.message || 'حدث خطأ ما');
      } finally {
        setLoading(false);
      }
    };

    getDrivers();
  }, []);

  const handleViewDetails = (id) => {
  navigate(`/driverdetails/${id}`);
};


  return (
    <div className="driver-container">
      <div className="driver-box">
        <h2 className="driver-title">قائمة السائقين</h2>
        <button className="add-driver-btn" onClick={() => navigate("/add-driver")}>
                  <FaPlus /> إضافة سائق  
                </button>
        {loading ? (
          <p className="loading-text">جارٍ التحميل...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : (
          <table className="driver-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>البريد الإلكتروني</th>
                <th>رقم الهاتف</th>
                <th>الدور</th>
                <th>تفاصيل</th>
              </tr>
            </thead>
            <tbody>
              {Drivers.map((driver) => (
                <tr key={driver.user.id}>
                  <td>{driver.user.name}</td>
                  <td>{driver.user.email}</td>
                  <td>{driver.user.phone}</td>
                  <td>{driver.user.role}</td>
                  <td>
                    <button
                      className="details-button"
                      onClick={() => handleViewDetails(driver.id)}
                    >
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DriversList;
