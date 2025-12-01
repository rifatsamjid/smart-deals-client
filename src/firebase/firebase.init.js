// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDE7ukKw0FPBxKSoBl2xxUgY2y_IDL_lug",
  authDomain: "samrt-deals-561a7.firebaseapp.com",
  projectId: "samrt-deals-561a7",
  storageBucket: "samrt-deals-561a7.firebasestorage.app",
  messagingSenderId: "111244974825",
  appId: "1:111244974825:web:98f75311f23101d94aae78"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);