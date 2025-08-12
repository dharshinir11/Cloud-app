import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyBF78ceikWOXmrTt78-8gHY6-Jaci7YJro",
  authDomain: "postit-app-2d977.firebaseapp.com",
  projectId: "postit-app-2d977",
  storageBucket: "postit-app-2d977.firebasestorage.app",
  messagingSenderId: "675728099043",
  appId: "1:675728099043:web:e0e1e85bb21447391ba7d6",
  measurementId: "G-TB0TSQJGQ1"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
