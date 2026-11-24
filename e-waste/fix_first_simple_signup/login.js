
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAZH5s8o1YHJXIEbctsEx88P8BSQ5Xzxw4",
  authDomain: "fix-first.firebaseapp.com",
  projectId: "fix-first",
  storageBucket: "fix-first.firebasestorage.app",
  messagingSenderId: "719646555712",
  appId: "1:719646555712:web:0573c41fd87fdf95fbe9a5",
  measurementId: "G-6DJ7C5G0CX"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// Get login form
const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  message.textContent = "Logging in...";

  try {
    // Authenticate user
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    console.log("Logged in user:", user);

    // Retrieve user's Firestore profile
    let userProfile = null;

    try {
      const profileRef = doc(db, "users", user.uid);
      const profileSnapshot = await getDoc(profileRef);

      if (profileSnapshot.exists()) {
        userProfile = profileSnapshot.data();
        console.log("User profile:", userProfile);
      } else {
        console.log("No Firestore profile found for this user.");
      }
    } catch (profileError) {
      console.error("Profile retrieval error:", profileError);
    }

    message.textContent = "Login successful! Welcome back.";

    // Redirect to Fix First homepage
    window.location.href = "../1.html";

  } catch (error) {
    console.error("Login error:", error);

    if (error.code === "auth/too-many-requests") {
      message.textContent =
        "Too many attempts. Please try again later.";

    } else if (
      error.code === "auth/invalid-credential"
    ) {
      message.textContent =
        "Incorrect email or password.";

    } else if (error.code === "auth/invalid-email") {
      message.textContent =
        "Please enter a valid email.";

    } else {
      message.textContent =
        "Login failed. Please try again.";
    }
  }
});
