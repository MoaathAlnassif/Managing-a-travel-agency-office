import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchNotifications } from '../services/api';
import { FaBell } from 'react-icons/fa';
import './TopBar.css';

const TopBar = ({ refreshTrigger }) => {
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const token = localStorage.getItem('admin_token');
    if (!token) {
      console.log('Token not found');
      return;
    }
    const loadUnreadCount = async () => {
      try {
        const response = await fetchNotifications();
        setUnreadCount(response.data?.unread.length || 0);
      } catch (error) {
        console.error('Failed to fetch notifications count:', error);
        setUnreadCount(0);
      }
    };
    loadUnreadCount();
    const intervalId = setInterval(loadUnreadCount, 30000);
    return () => clearInterval(intervalId);
  }, [refreshTrigger]);

  return (
    <header className="topbar">

      <div className="topbar-brand">
        مكتب الفصول الأربعة للسياحة والسفر
      </div>
      <div className="topbar-right">
        
        <button
          className="topbar-icon-button"
          onClick={() => navigate('/notifications')}
          title="الإشعارات"
        >
          <FaBell />
          {unreadCount > 0 && (
            <span className="notification-badge">{unreadCount}</span>
          )}
        </button>

      </div>
    </header>
  );
};

export default TopBar;