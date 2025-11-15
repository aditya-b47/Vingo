// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "vingo-food-delivery-f51be.firebaseapp.com",
  projectId: "vingo-food-delivery-f51be",
  storageBucket: "vingo-food-delivery-f51be.firebasestorage.app",
  messagingSenderId: "24696039281",
  appId: "1:24696039281:web:9c0c2d80f038e43ef0b8d0"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app)
export {app,auth}