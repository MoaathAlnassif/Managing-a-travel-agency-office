// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getMessaging } from "firebase/messaging";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDWoAyCZkecMaB6Szc2I1bCJo1Q1iqfJHc",
  authDomain: "travel-agency-office.firebaseapp.com",
  projectId: "travel-agency-office",
  storageBucket: "travel-agency-office.firebasestorage.app",
  messagingSenderId: "262650976930",
  appId: "1:262650976930:web:76569f544cc7adaa5f15fb",
  measurementId: "G-SZYJ9E0TK8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const messaging = getMessaging(app);
export { messaging };
