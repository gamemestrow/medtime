// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const apiKey = process.env.firekey;

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "medtime-a1e1a.firebaseapp.com",
  projectId: "medtime-a1e1a",
  storageBucket: "medtime-a1e1a.firebasestorage.app",
  messagingSenderId: "188220827020",
  appId: "1:188220827020:web:1ba760f5de954624c0e2a9",
  measurementId: "G-8HC8C4MTLF"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);