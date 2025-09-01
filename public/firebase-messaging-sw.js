/* eslint-disable no-undef */
// firebase-messaging-sw.js

// استيراد سكريبتات Firebase داخل الـ Service Worker
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/9.6.10/firebase-messaging-compat.js");

// تهيئة Firebase داخل الـ Service Worker
firebase.initializeApp({
  apiKey: "AIzaSyDWoAyCZkecMaB6Szc2I1bCJo1Q1iqfJHc",
  authDomain: "travel-agency-office.firebaseapp.com",
  projectId: "travel-agency-office",
  storageBucket: "travel-agency-office.firebasestorage.app",
  messagingSenderId: "262650976930",
  appId: "1:262650976930:web:76569f544cc7adaa5f15fb",
  measurementId: "G-SZYJ9E0TK8"
});

// الحصول على Messaging instance
const messaging = firebase.messaging();

// استقبال الإشعارات لما يكون التطبيق مغلق أو في الخلفية
messaging.onBackgroundMessage(function (payload) {
  console.log("[firebase-messaging-sw.js] Received background message ", payload);

  const notificationTitle = payload.notification?.title || "New Notification";
  const notificationOptions = {
    body: payload.notification?.body || "You have a new message.",
    icon: "/logo192.png", // تقدر تغيّر الأيقونة
  };

  return self.registration.showNotification(notificationTitle, notificationOptions);
});
