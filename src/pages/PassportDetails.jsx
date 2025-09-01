import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getPassportRequestDetails } from '../services/api'; 
import './PassportDetails.css'; 

const API_STORAGE_URL = 'http://127.0.0.1:8000/storage/';

const PassportDetails = () => {
    const { id } = useParams();
    const [passport, setPassport] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        console.log(`Fetching details for passport ID: ${id}`);
        const fetchDetails = async () => {
            try {
                setLoading(true);
                const data = await getPassportRequestDetails(id);
                console.log('API response received:', data); // <-- طباعة البيانات المستلمة
                
                if (data) {
                    setPassport(data);
                    setError(null);
                } else {
                    // في حال لم ترجع الدالة بأي بيانات لسبب ما
                    throw new Error('No data returned from API function.');
                }

            } catch (err) {
                console.error('🔴 Error fetching passport details:', err); // <-- طباعة الخطأ بالتفصيل
                setError('حدث خطأ أثناء جلب تفاصيل الطلب. يرجى التأكد من صحة رقم الطلب أو مراجعة الكونسول.');
            } finally {
                setLoading(false);
            }
        };

        fetchDetails();
    }, [id]);

    if (loading) {
        return <div className="details-container loader-container"><div className="loader"></div></div>;
    }

    // سنعرض رسالة الخطأ التفصيلية التي قمنا بتعيينها
    if (error) {
        return <div className="details-container error-container"><h2>{error}</h2></div>;
    }
    
    // تم تغيير الشرط قليلاً ليكون أوضح
    if (!passport) {
        return <div className="details-container"><h2>لم يتم العثور على بيانات الطلب.</h2></div>;
    }

    // دوال مساعدة لتنسيق البيانات
    const formatDate = (dateString) => new Date(dateString).toLocaleDateString('ar-EG');
    const getGender = (gender) => gender === 'male' ? 'ذكر' : 'أنثى';
    const getBoolean = (value) => value ? 'نعم' : 'لا';

    return (
        <div className="details-container">
            {/* ... باقي الكود كما هو ... */}
            <div className="details-header">
                <h1>تفاصيل طلب الجواز رقم: {passport.id}</h1>
                <Link to="/passports" className="back-button">العودة للقائمة</Link>
            </div>

            {/* بطاقة معلومات مقدم الطلب */}
            <div className="details-card">
                <h2 className="card-header">معلومات مقدم الطلب</h2>
                <div className="card-content details-grid">
                    <div className="detail-item">
                        <span className="detail-label">الاسم الكامل:</span>
                        <span className="detail-value">{passport.user?.name}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">البريد الإلكتروني:</span>
                        <span className="detail-value">{passport.user?.email}</span>
                    </div>
                    <div className="detail-item">
                        <span className="detail-label">رقم الهاتف:</span>
                        <span className="detail-value">{passport.user?.phone}</span>
                    </div>
                </div>
            </div>

            {/* بطاقة المعلومات الشخصية */}
            <div className="details-card">
                <h2 className="card-header">المعلومات الشخصية</h2>
                <div className="card-content details-grid personal-info-grid">
                    <div className="personal-info-text">
                        <div className="detail-item"><span className="detail-label">الاسم الأول:</span><span className="detail-value">{passport.personal_info?.first_name}</span></div>
                        <div className="detail-item"><span className="detail-label">اسم الأب:</span><span className="detail-value">{passport.personal_info?.father_name}</span></div>
                        <div className="detail-item"><span className="detail-label">اسم العائلة:</span><span className="detail-value">{passport.personal_info?.last_name}</span></div>
                        <div className="detail-item"><span className="detail-label">اسم الأم:</span><span className="detail-value">{passport.personal_info?.mother_name}</span></div>
                        <div className="detail-item"><span className="detail-label">تاريخ الميلاد:</span><span className="detail-value">{formatDate(passport.personal_info?.date_of_birth)}</span></div>
                        <div className="detail-item"><span className="detail-label">مكان الميلاد:</span><span className="detail-value">{passport.personal_info?.place_of_birth}</span></div>
                        <div className="detail-item"><span className="detail-label">الجنس:</span><span className="detail-value">{getGender(passport.personal_info?.gender)}</span></div>
                    </div>
                    <div className="personal-photo-container">
                        <img src={`${API_STORAGE_URL}${passport.personal_info?.personal_photo}`} alt="الصورة الشخصية" className="personal-photo" />
                        <span className="photo-caption">الصورة الشخصية</span>
                    </div>
                </div>
            </div>

            {/* بطاقة بيانات الجنسية والجواز */}
            <div className="details-card">
                <h2 className="card-header">بيانات الجنسية والجواز</h2>
                 <div className="card-content details-grid">
                    <div className="detail-item"><span className="detail-label">الجنسية:</span><span className="detail-value">{passport.nationality_info?.nationality}</span></div>
                    <div className="detail-item"><span className="detail-label">الرقم الوطني:</span><span className="detail-value">{passport.nationality_info?.national_number}</span></div>
                    <div className="detail-item"><span className="detail-label">رقم الجواز (إن وجد):</span><span className="detail-value">{passport.passport_number || 'لا يوجد'}</span></div>
                    <div className="detail-item"><span className="detail-label">نوع الجواز المطلوب:</span><span className="detail-value">{passport.passport_details?.type === 'regular' ? 'عادي' : 'خاص'}</span></div>
                    <div className="detail-item"><span className="detail-label">يملك جواز قديم؟</span><span className="detail-value">{getBoolean(passport.passport_details?.has_old_passport)}</span></div>
                    <div className="detail-item"><span className="detail-label">عدد المرافقين:</span><span className="detail-value">{passport.passport_details?.num_dependents}</span></div>
                 </div>
            </div>


            {/* بطاقة المستندات المرفقة */}
            <div className="details-card">
                <h2 className="card-header">المستندات المرفقة</h2>
                <div className="card-content documents-grid">
                    <div className="document-item">
                        <p>صورة الهوية (الأمامية)</p>
                        <img src={`${API_STORAGE_URL}${passport.documents?.identity_front}`} alt="الهوية الأمامية" className="document-image"/>
                    </div>
                    <div className="document-item">
                        <p>صورة الهوية (الخلفية)</p>
                        <img src={`${API_STORAGE_URL}${passport.documents?.identity_back}`} alt="الهوية الخلفية" className="document-image"/>
                    </div>
                    {passport.documents?.old_passport_page1 &&
                        <div className="document-item">
                            <p>الجواز القديم (صفحة 1)</p>
                            <img src={`${API_STORAGE_URL}${passport.documents.old_passport_page1}`} alt="الجواز القديم 1" className="document-image"/>
                        </div>
                    }
                    {passport.documents?.old_passport_page2 &&
                        <div className="document-item">
                            <p>الجواز القديم (صفحة 2)</p>
                            <img src={`${API_STORAGE_URL}${passport.documents.old_passport_page2}`} alt="الجواز القديم 2" className="document-image"/>
                        </div>
                    }
                </div>
            </div>
        </div>
    );
};

export default PassportDetails;