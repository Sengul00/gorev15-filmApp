// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from"firebase/firestore";
import {getStorage} from"firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyC2FSAkz8L5j2unPMDXiEn7rLem8ZBqCWg",
  authDomain: "fir-c7ea2.firebaseapp.com",
  projectId: "fir-c7ea2",
  storageBucket: "fir-c7ea2.firebasestorage.app",
  messagingSenderId: "1045011329147",
  appId: "1:1045011329147:web:3d875da08cd96ad60072de",
  measurementId: "G-SPSHM278HT"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const storage = getStorage(app);