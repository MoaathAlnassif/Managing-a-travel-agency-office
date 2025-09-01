import React, { useEffect, useState } from 'react';
import { getAllTicketRequests, handleTicketRequest } from '../services/api'; 
import './TicketRequestsList.css';
import { FaTicketAlt } from 'react-icons/fa';

const TicketRequestsList = () => {
  const [reqs, setReqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const [modal, setModal] = useState({
    isOpen: false,
    requestId: null,
    reason: '',
  });

  useEffect(() => {
    const fetchReqs = async () => {
      try {
        setLoading(true);
        const data = await getAllTicketRequests();
        setReqs(data);
        setError('');
      } catch (error) {
        setError('حدث خطأ أثناء جلب طلبات التذاكر.');
      } finally {
        setLoading(false);
      }
    };
    fetchReqs();
  }, []);

  const processRequest = async (requestId, status, reason = null) => {
    try {
      await handleTicketRequest(requestId, status, reason);
      setReqs(prevReqs =>
        prevReqs.map(r =>
          r.id === requestId ? { ...r, status: status } : r
        )
      );
      if (modal.isOpen) {
        setModal({ isOpen: false, requestId: null, reason: '' });
      }
      alert('تمت معالجة الطلب بنجاح!');
    } catch (err) {
      alert('فشل في معالجة الطلب. يرجى المحاولة مرة أخرى.');
    }
  };

  const openRejectModal = (requestId) => {
    setModal({ isOpen: true, requestId: requestId, reason: '' });
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('ar-EG');
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'pending':
        return { text: 'قيد المراجعة', className: 'status-pending' };
      case 'approved':
        return { text: 'مقبول', className: 'status-approved' };
      case 'rejected':
        return { text: 'مرفوض', className: 'status-rejected' };
      default:
        return { text: status || 'غير محدد', className: 'status-unknown' };
    }
  };

  if (loading) {
    return <div className="requests-loading">جاري تحميل طلبات التذاكر...</div>;
  }
  
  if (error) {
    return <div className="requests-loading">{error}</div>;
  }

  return (
    <div className="ticket-requests-container">
      <div className="header">
        <h2><FaTicketAlt /> طلبات التذاكر</h2>
      </div>

      <div className="table-wrapper">
        {reqs.length > 0 ? (
          <table className="ticket-requests-table">
            <thead>
              <tr>
                <th>رقم الطلب</th>
                <th>المستخدم</th>
                <th>نوع التذكرة</th>
                <th>الحالة</th>
                <th>تاريخ الإنشاء</th>
                <th>الإجراءات</th>
              </tr>
            </thead>
            <tbody>
              {reqs.map(req => {
                const statusInfo = getStatusInfo(req.status);
                return (
                  <tr key={req.id}>
                    <td>{req.id}</td>
                    <td>{req.user?.name || req.user_name || '-'}</td>
                    <td>{req.ticket_type || '-'}</td>
                    <td>
                      <span className={`status-badge ${statusInfo.className}`}>
                        {statusInfo.text}
                      </span>
                    </td>
                    <td>{formatDate(req.created_at)}</td>
                    <td className="action-buttons-cell">
                      {req.status === 'pending' ? (
                        <>
                          <button className="action-btn btn-approve" onClick={() => processRequest(req.id, 'approved')}>
                            قبول
                          </button>
                          <button className="action-btn btn-reject" onClick={() => openRejectModal(req.id)}>
                            رفض
                          </button>
                        </>
                      ) : (
                        <span className="status-processed">تمت المعالجة</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <p className="no-requests-message">لا توجد طلبات تذاكر حالياً.</p>
        )}
      </div>

      {modal.isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>سبب رفض الطلب رقم {modal.requestId}</h3>
            <textarea
              placeholder="اكتب سبب الرفض هنا..."
              value={modal.reason}
              onChange={(e) => setModal({ ...modal, reason: e.target.value })}
            />
            <div className="modal-buttons">
              <button
                className="action-btn"
                style={{ backgroundColor: 'var(--grey-accent)' }}
                onClick={() => setModal({ isOpen: false, requestId: null, reason: '' })}
              >
                إلغاء
              </button>
              <button
                className="action-btn btn-reject"
                onClick={() => processRequest(modal.requestId, 'rejected', modal.reason)}
              >
                تأكيد الرفض
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketRequestsList;