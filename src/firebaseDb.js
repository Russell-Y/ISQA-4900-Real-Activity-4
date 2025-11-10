import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

// Import the functions you need from the SDKs you need
//import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCdiea27lVD3uiRGS4Lx3x28t2Qci1CebY",
  authDomain: "subscriptions-9c5be.firebaseapp.com",
  projectId: "subscriptions-9c5be",
  storageBucket: "subscriptions-9c5be.firebasestorage.app",
  messagingSenderId: "549150113863",
  appId: "1:549150113863:web:c5877960c646c77650f162"
};

// Initialize Firebase
//const app = initializeApp(firebaseConfig);

//const firebaseConfig = {
//apiKey: "YOUR API KEY",
//authDomain: "YOUR AUTH DOMAIN",
//projectId: "YOUR PROJECT ID",
//storageBucket: "YOUR STORAGE BUCKET",
//messagingSenderId: "YOUR SENDER ID",
//appId: "YOUR APP ID"
//};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
export const auth = getAuth(app);
export default db;
