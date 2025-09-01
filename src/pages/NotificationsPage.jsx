
import React, { useEffect, useState } from 'react';
import { fetchNotifications, deleteNotification, markNotificationRead } from '../services/api';
import { requestPermission, onMessageListener } from '../firebaseNotifications'; 
import './NotificationsPage.css'; 

const NotificationsPage = ({ onNotificationsChanged }) => {
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  
  useEffect(() => {
    // جلب الإشعارات القديمة من API
    const loadNotifications = async () => {
      setLoading(true);
      setError('');
      try {
        const response = await fetchNotifications();
        const unreadNotifs = response.data?.unread || response.unread || response || [];
        setNotifications(unreadNotifs);
      } catch (err) {
        setError('فشل في جلب الإشعارات');
        console.error('Failed to fetch notifications:', err);
      } finally {
        setLoading(false);
      }
    };
    loadNotifications();

    // طلب إذن إشعارات Firebase
    requestPermission();

    // استماع للإشعارات الجديدة من Firebase
    onMessageListener().then((payload) => {
      console.log("رسالة واردة:", payload);
      setNotifications((prev) => [
        {
          id: Date.now(), // مؤقت
          data: { message: payload.notification?.title || "إشعار جديد" },
          created_at: new Date(),
        },
        ...prev,
      ]);
    });
  }, []);
  

  const handleDelete = async (id) => {
    if (!window.confirm('هل أنت متأكد من حذف هذا الإشعار؟')) return;

    try {
      await deleteNotification(id); 
      setNotifications(prev => prev.filter(n => n.id !== id));
      if (onNotificationsChanged) onNotificationsChanged();
    } catch (err) {
      alert('حدث خطأ أثناء حذف الإشعار');
      console.error('Error deleting notification:', err);
    }
  };

  const handleMarkRead = async (id) => {
    try {
      await markNotificationRead(id);
      setNotifications(prev => prev.filter(n => n.id !== id));
      if (onNotificationsChanged) onNotificationsChanged();
    } catch (err) {
      alert('حدث خطأ أثناء تحديد الإشعار كمقروء');
      console.error('Error marking notification as read:', err);
    }
  };

  return (
    <div className="notifications-container">
      <div className="notifications-header">
        <h2>الإشعارات</h2>
      </div>

      {loading && <p className="loading-message">جاري التحميل...</p>}
      {error && <p className="error-message">{error}</p>}

      {!loading && !error && (
        <div className="notifications-list">
          {notifications.length === 0 ? (
            <p className="no-notifications-message">لا توجد إشعارات جديدة</p>
          ) : (
            notifications.map(n => (
              <div key={n.id} className="notification-item">
                <div className="notification-content">
                  <p>{n.data?.message || 'رسالة جديدة'}</p>
                  <small>
                    {new Date(n.created_at).toLocaleString('ar-EG', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </small>
                </div>
                <div className="notification-actions">
                  <button
                    onClick={() => handleMarkRead(n.id)}
                    className="notification-btn mark-read-btn"
                    title="تحديد كمقروء"
                  >
                    مقروء
                  </button>
                  <button
                    onClick={() => handleDelete(n.id)}
                    className="notification-btn delete-btn"
                    title="حذف الإشعار"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default NotificationsPage;