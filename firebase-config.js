// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyB9H0kl8HANe0ulVMjACMNiuobuQ_rrUrA",
  authDomain: "admin-52d83.firebaseapp.com",
  databaseURL: "https://admin-52d83-default-rtdb.firebaseio.com",
  projectId: "admin-52d83",
  storageBucket: "admin-52d83.firebasestorage.app",
  messagingSenderId: "596001932290",
  appId: "1:596001932290:web:5f1fea8cc1585a3946531b",
  measurementId: "G-F1B3KNFM8Y"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };