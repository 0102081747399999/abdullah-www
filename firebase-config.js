import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAuth, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-firestore.js";
import { getStorage } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-storage.js";

const firebaseConfig = {
  apiKey: "AIzaSyBk8kORZVOCIUdD9qJYLXp3csAMcb6y0Z8",
  authDomain: "abdullah-ab02d.firebaseapp.com",
  projectId: "abdullah-ab02d",
  storageBucket: "abdullah-ab02d.firebasestorage.app",
  messagingSenderId: "125959133704",
  appId: "1:125959133704:web:64dae02c24c7e3b77a8fbd",
  measurementId: "G-8L3566HKZ9"
};

// ⚠️ ضع هنا إيميل Gmail الخاص بك (المالك الوحيد المسموح له بالتعديل)
export const OWNER_EMAIL = "PUT_YOUR_GMAIL_HERE@gmail.com";

export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
export const provider = new GoogleAuthProvider();

// Analytics (اختياري، لا يمنع التطبيق لو فشل)
import("https://www.gstatic.com/firebasejs/11.0.2/firebase-analytics.js")
  .then(m => m.getAnalytics(app)).catch(() => {});
