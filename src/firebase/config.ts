import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
 
const firebaseConfig = {
    apiKey: "AIzaSyD_o2DeZd-z4uSQ1w_1bowz8j-9COJsdpo",
    authDomain: "financemanagement-466d5.firebaseapp.com",
    projectId: "financemanagement-466d5",
    storageBucket: "financemanagement-466d5.firebasestorage.app",
    messagingSenderId: "410346976946",
    appId: "1:410346976946:web:951c3b7abdfb9ad6da7bab",
    measurementId: "G-RMR519DVQ7"
  };
 
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);