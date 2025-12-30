// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import {getStorage} from 'firebase/storage'
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: "varshitha-reddy.firebaseapp.com",
  projectId: "varshitha-reddy",
  storageBucket: "varshitha-reddy.firebasestorage.app",
  messagingSenderId: "110174194437",
  appId: "1:110174194437:web:44afda1d51509b5c81056c",
  measurementId: "G-1570TWMXKQ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const storage=getStorage(app)