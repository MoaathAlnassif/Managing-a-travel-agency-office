import React, { useEffect, useState } from 'react';
import { getAllPassportRequests, handlePassportRequest } from '../services/api';
import { useNavigate } from "react-router-dom";
import { FaEye } from 'react-icons/fa';
import './PassportRequestsList.css';

const PassportRequestsList = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState({ open: false, id: null, reason: '' });
  const navigate = useNavigate();
  

  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const data = await getAllPassportRequests();
        setRequests(data);
      } catch {
        alert('حدث خطأ أثناء جلب طلبات الجوازات.');
      } finally {
        setLoading(false);
      }
    };
    fetchRequests();
  }, []);

  const process = async (id, status, reason = '') => {
    try {
      await handlePassportRequest(id, status, reason);
      setRequests(prev =>
        prev.map(r =>
          r.id === id ? { ...r, status } : r
        )
      );
      alert('تم معالجة الطلب بنجاح.');
    } catch {
      alert('فشل في معالجة الطلب.');
    } finally {
      setModal({ open: false, id: null, reason: '' });
    }
  };

  const getStatusInfo = (status) => {
    switch (status) {
      case 'processing':
        return { text: 'قيد المعالجة', className: 'status-processing' };
      case 'completed':
        return { text: 'مقبول', className: 'status-completed' };
      case 'rejected':
        return { text: 'مرفوض', className: 'status-rejected' };
      default:
        return { text: status, className: 'status-unknown' };
    }
  };

  const handleViewDetails = (req) => {
    navigate(`/passports/${req.id}`);
  };


  if (loading) return <div className="passport-requests-container">جاري تحميل...</div>;
  if (!requests.length) return <div className="passport-requests-container">لا توجد طلبات.</div>;

  return (
    <div className="passport-requests-container">
      <div className="header">
        <h2>طلبات جوازات السفر</h2>
      </div>
      <div className="table-wrapper">
        <table className="passport-requests-table">
          <thead>
            <tr>
              <th>#</th>
              <th>النوع</th>
              <th>السعر</th>
              <th>تاريخ الطلب</th>
              <th>الحالة</th>
              <th>الإجراءات</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((req, index) => {
              const statusInfo = getStatusInfo(req.status);
              return (
                <tr key={req.id}>
                  <td>{index + 1}</td>
                  <td>{req.passport_type === 'urgent' ? 'عاجل' : 'عادي'}</td>
                  <td>{req.price} ريال</td>
                  <td>{new Date(req.created_at).toLocaleDateString()}</td>
                  <td>
                    <span className={`status-badge ${statusInfo.className}`}>
                      {statusInfo.text}
                    </span>
                  </td>
                  <td className="action-buttons-cell">
                    <button className="action-btn details-btn" onClick={() => handleViewDetails(req)}>
                                        <FaEye />
                      عرض التفاصيل
                    </button>
                  {req.status === 'processing' ? (
                  <>
                    <button className="action-btn btn-approve" onClick={() => process(req.id, 'completed')}>
                      قبول
                    </button>
                    <button className="action-btn btn-reject" onClick={() => setModal({ open: true, id: req.id, reason: '' })}>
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
      </div>

      {modal.open && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>رفض الطلب رقم {modal.id}</h3>
            <textarea
              placeholder="سبب الرفض (اختياري)"
              value={modal.reason}
              onChange={e => setModal(m => ({ ...m, reason: e.target.value }))}
            />
            <div className="modal-buttons">
              <button 
                className="action-btn" 
                style={{background: 'var(--grey-accent)'}}
                onClick={() => setModal({ open: false, id: null, reason: '' })}
              >
                إلغاء
              </button>
              <button className="action-btn btn-reject" onClick={() => process(modal.id, 'rejected', modal.reason)}>
                تأكيد الرفض
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PassportRequestsList;