// firebaseConfig.js
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";



// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCAg_sANI8jObRzHJcKEZLbPchOIDaJNOg",
  authDomain: "mern-blog-6c867.firebaseapp.com",
  projectId: "mern-blog-6c867",
  storageBucket: "mern-blog-6c867.firebasestorage.app",
  messagingSenderId: "814579124286",
  appId: "1:814579124286:web:2c9b4121dc8f7810ada96f"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
// Initialize Services
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();