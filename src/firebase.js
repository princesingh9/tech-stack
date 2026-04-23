import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCaKbHHxNw_lRLlMoN96qTIqXRqXNU6Nmw",
  authDomain: "test2-a4147.firebaseapp.com",
  databaseURL: "https://test2-a4147-default-rtdb.firebaseio.com",
  projectId: "test2-a4147",
  storageBucket: "test2-a4147.firebasestorage.app",
  messagingSenderId: "333794880687",
  appId: "1:333794880687:web:5b2434279f3ca30d42b85a",
  measurementId: "G-NSNS4F1SYR"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
export const db = getFirestore(app);
