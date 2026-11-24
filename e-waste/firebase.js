
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZH5s8o1YHJXIEbctsEx88P8BSQ5Xzxw4",
  authDomain: "fix-first.firebaseapp.com",
  projectId: "fix-first",
  storageBucket: "fix-first.firebasestorage.app",
  messagingSenderId: "719646555712",
  appId: "1:719646555712:web:49002bcf2dc08a50fbe9a5",
  measurementId: "G-VX772SE944"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore database
const db = getFirestore(app);

// Make Firebase available to other scripts
window.firebaseApp = app;
window.db = db;

console.log("Fix First connected to Firebase!");
