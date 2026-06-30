import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBv57GoncDCf_gRfQolvKHtkhOPhmadYuc",
  authDomain: "image-detection-487522.firebaseapp.com",
  projectId: "image-detection-487522",
  storageBucket: "image-detection-487522.firebasestorage.app",
  messagingSenderId: "1072792673811",
  appId: "1:1072792673811:web:47558db6224ac92997e9e6",
  measurementId: "G-SKH2T611DQ"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);