// Import Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  deleteDoc,
  doc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import {
  getAuth,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Your config
// NOTE: This key is safe to expose in client code — Firebase client keys are not secrets.
// Actual protection comes from Firestore Security Rules + Firebase Authentication (see below).
const firebaseConfig = {
  apiKey: "AIzaSyB51tmrk-P1OrNoM9LAJA6ITjujxkYzhGo",
  authDomain: "shawarmahut-44d19.firebaseapp.com",
  projectId: "shawarmahut-44d19",
  storageBucket: "shawarmahut-44d19.firebasestorage.app",
  messagingSenderId: "985119543423",
  appId: "1:985119543423:web:fc342d8c174cf37133af4a"
};

// Initialize
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Export
export {
  db,
  auth,
  collection,
  addDoc,
  getDocs,
  onSnapshot,
  deleteDoc,
  doc,
  signInWithEmailAndPassword,
  onAuthStateChanged,
  signOut
};