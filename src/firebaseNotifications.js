import { messaging } from "./firebase";
import { getToken, onMessage } from "firebase/messaging";

// طلب الإذن من المستخدم وجلب الـ token
export const requestPermission = async () => {
  try {
    const token = await getToken(messaging, {
      vapidKey: "YOUR_VAPID_KEY", // هذا تجيبه من Firebase console
    });
    if (token) {
      console.log("FCM Token:", token);
      // هنا ابعثه للباك إند عشان يرسل إشعارات له
      return token;
    } else {
      console.warn("لم يتم الحصول على إذن للإشعارات");
    }
  } catch (error) {
    console.error("Error getting permission:", error);
  }
};

// listener لتلقي الإشعارات في الواجهة الأمامية
export const onMessageListener = () =>
  new Promise((resolve) => {
    onMessage(messaging, (payload) => {
      resolve(payload);
    });
  });
