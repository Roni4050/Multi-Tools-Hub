/**
 * MultiTools Hub - Firebase SDK & Google Analytics Initializer
 */
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";
import { getAnalytics, isSupported } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-analytics.js";

// Web app's Firebase configuration
export const firebaseConfig = {
  apiKey: "AIzaSyCCcTaKrY52vUrEY6T3buu-qjjNSb6wHFY",
  authDomain: "alltools-online.firebaseapp.com",
  projectId: "alltools-online",
  storageBucket: "alltools-online.firebasestorage.app",
  messagingSenderId: "307218034319",
  appId: "1:307218034319:web:eddf65deea040a05b08afa",
  measurementId: "G-XWW83V3RKS"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);

// Initialize Analytics (guarded with isSupported check for privacy/compatibility)
export let analytics = null;
isSupported().then((supported) => {
  if (supported) {
    analytics = getAnalytics(app);
    window.firebaseAnalytics = analytics;
  }
}).catch((err) => {
  console.debug("Firebase Analytics not supported in this environment:", err);
});
