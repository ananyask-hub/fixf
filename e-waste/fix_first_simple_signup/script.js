
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  createUserWithEmailAndPassword,
  updateProfile
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAZH5s8o1YHJXIEbctsEx88P8BSQ5Xzxw4",
  authDomain: "fix-first.firebaseapp.com",
  projectId: "fix-first",
  storageBucket: "fix-first.firebasestorage.app",
  messagingSenderId: "719646555712",
  appId: "1:719646555712:web:0573c41fd87fdf95fbe9a5",
  measurementId: "G-6DJ7C5G0CX"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const signupForm = document.getElementById("signupForm");
const message = document.getElementById("message");

signupForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  message.textContent = "Creating your account...";

  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    );

    const user = userCredential.user;

    await updateProfile(user, {
      displayName: name
    });

    // Save user information in Cloud Firestore
    try {
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        name: name,
        email: user.email,
        createdAt: serverTimestamp()
      });
    } catch (firestoreError) {
      console.error("Firestore error:", firestoreError);
      message.textContent =
        "Account created, but profile could not be saved. Please contact support.";
      return;
    }

    message.textContent = "Account created successfully!";

    window.location.href = "../1.html";

  } catch (error) {
    console.error(error);

    if (error.code === "auth/email-already-in-use") {
      message.textContent = "This email is already registered.";
    } else if (error.code === "auth/weak-password") {
      message.textContent = "Password must be at least 8 characters.";
    } else if (error.code === "auth/invalid-email") {
      message.textContent = "Please enter a valid email address.";
    } else {
      message.textContent = "Registration failed. Please try again.";
    }
  }
});
