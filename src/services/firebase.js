import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAHzgNIhEwoXEKzjY02W0F6BFlRunTa8Oc",
  authDomain: "somativa2-react-57ae3.firebaseapp.com",
  projectId: "somativa2-react-57ae3",
  storageBucket: "somativa2-react-57ae3.firebasestorage.app",
  messagingSenderId: "31152220166",
  appId: "1:31152220166:web:faf165e0219d24b0767b87",
  measurementId: "G-H2GJ07EBL0"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
