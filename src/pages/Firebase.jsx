// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDEMTze9JyKqAY7btIw4_8HTWRiCd7-04o",
  authDomain: "auth-2606.firebaseapp.com",
  projectId: "auth-2606",
  storageBucket: "auth-2606.firebasestorage.app",
  messagingSenderId: "100562151467",
  appId: "1:100562151467:web:64fed5a2c994c65a85226e",
  measurementId: "G-9D4Q29YB6N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;