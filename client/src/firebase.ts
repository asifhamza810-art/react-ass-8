import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBQho5Zqq0eWQLKGHvMjj6WoHnZt5469vU",
  authDomain: "react-real-8.firebaseapp.com",
  projectId: "react-real-8",
  storageBucket: "react-real-8.firebasestorage.app",
  messagingSenderId: "1054554115925",
  appId: "1:1054554115925:web:bfa1734ddab654522ba9dc"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
