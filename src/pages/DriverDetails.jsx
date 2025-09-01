import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchdriverById } from "../services/api";
import "./DriverDetails.css";

const DriverDetails = () => {
  const { id } = useParams();
  const [driver, setDriver] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDriver = async () => {
      try {
        const res = await fetchdriverById(id);
        setDriver(res.driver);
      } catch (err) {
        setError("فشل في تحميل بيانات السائق");
      } finally {
        setLoading(false);
      }
    };
    fetchDriver();
  }, [id]);

  if (loading) return <div className="driver-details-container">جارٍ التحميل...</div>;
  if (error) return <div className="driver-details-container error">{error}</div>;
  if (!driver) return null;

  return (
    <div className="driver-details-container">
      <h2>تفاصيل السائق</h2>
      <div className="driver-card">
        <h3>{driver.user.name}</h3>
        <p><strong>البريد الإلكتروني:</strong> {driver.user.email}</p>
        <p><strong>رقم الهاتف:</strong> {driver.user.phone}</p>
        <p><strong>الحالة:</strong> {driver.status === "available" ? "متاح" : "غير متاح"}</p>
        <p><strong>الموقع الحالي:</strong> {driver.current_latitude}, {driver.current_longitude}</p>
        <p><strong>عدد الرحلات الكلي:</strong> {driver.statistics.total_trips}</p>
        <p><strong>عدد الرحلات المكتملة:</strong> {driver.statistics.completed_trips}</p>
        <p><strong>متوسط التقييم:</strong> {driver.statistics.average_rating}</p>
        <p><strong>إجمالي الأرباح:</strong> {driver.statistics.total_earnings} ريال</p>
        <p><strong>إجمالي المسافة:</strong> {driver.statistics.total_distance} كم</p>
        <p><strong>تاريخ الإنشاء:</strong> {new Date(driver.created_at).toLocaleString()}</p>
      </div>
    </div>
  );
};

export default DriverDetails;
