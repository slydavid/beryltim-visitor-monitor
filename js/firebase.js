// 1) Create a Firebase project at https://console.firebase.google.com/
// 2) Register a Web app and paste its configuration below.
// Never put service-account credentials or private server keys in this file.
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyDA1LsLtdK994-xgv5LUnTDnSn0a4Wz-Ms",
  authDomain: "beryltimconsult.firebaseapp.com",
  projectId: "beryltimconsult",
  storageBucket: "beryltimconsult.firebasestorage.app",
  messagingSenderId: "488185847193",
  appId: "1:488185847193:web:401606c2075631ef118708",
  measurementId: "G-6P7WNY43CX"
};

export const firebaseConfigured = !firebaseConfig.apiKey.startsWith("PASTE_") &&
  !firebaseConfig.projectId.startsWith("YOUR_");

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
