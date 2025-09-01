import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom'; 
import { fetchAllUsers, setAuthToken } from '../services/api';
import './UsersList.css';

const UsersList = () => {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); 

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (token) {
      setAuthToken(token);
    }

    const getUsers = async () => {
      try {
        const data = await fetchAllUsers();
        setUsers(data.users.data);
      } catch (err) {
        setError(err.message || 'حدث خطأ ما');
      } finally {
        setLoading(false);
      }
    };

    getUsers();
  }, []);

  const handleViewDetails = (id) => {
  navigate(`/userdetails/${id}`);
};


  return (
    <div className="users-container">
      <div className="users-box">
        <h2 className="users-title">قائمة المستخدمين</h2>
        {loading ? (
          <p className="loading-text">جارٍ التحميل...</p>
        ) : error ? (
          <p className="error-text">{error}</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>الاسم</th>
                <th>البريد الإلكتروني</th>
                <th>رقم الهاتف</th>
                <th>الدور</th>
                <th>العمر</th>
                <th>تفاصيل</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                  <td>{user.role}</td>
                  <td>{user.age}</td>
                  <td>
                    <button
                      className="details-button"
                      onClick={() => handleViewDetails(user.id)}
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

export default UsersList;
