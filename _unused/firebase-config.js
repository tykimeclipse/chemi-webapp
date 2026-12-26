// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";

// Firebase 설정
const firebaseConfig = {
  apiKey: "AIzaSyAEgDONiYD9QlEKjYp7n7FeChlv56wDBp8",
  authDomain: "quiz-app-c250f.firebaseapp.com",
  databaseURL: "https://quiz-app-c250f-default-rtdb.firebaseio.com",
  projectId: "quiz-app-c250f",
  storageBucket: "quiz-app-c250f.firebasestorage.app",
  messagingSenderId: "415964949283",
  appId: "1:415964949283:web:6287a427e3325c52117a96",
  measurementId: "G-TZN9ZDY6X2"
};

// Firebase 초기화
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const analytics = getAnalytics(app);

// 다른 파일에서 import해서 쓸 수 있게 export
export { db };
