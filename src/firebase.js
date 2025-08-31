// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; 
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBvKbAmppC_p3sSScis-Zj_y46lu4uJ-Sg",
  authDomain: "schedule-management-ecc37.firebaseapp.com",
  projectId: "schedule-management-ecc37",
  storageBucket: "schedule-management-ecc37.firebasestorage.app",
  messagingSenderId: "1097319337401",
  appId: "1:1097319337401:web:e989f67eb28cef20b73a68",
  measurementId: "G-X0JC4FN6WG"
};

// Initialize Firebase
/*const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);*/
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);