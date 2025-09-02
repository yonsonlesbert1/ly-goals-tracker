import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore/lite";


const firebaseConfig = {
  apiKey: "AIzaSyDA1WUWDq8n5XMLZV5TFyleHiX3EMKmQYQ",
  authDomain: "ly-goal-tracker.firebaseapp.com",
  projectId: "ly-goal-tracker",
  storageBucket: "ly-goal-tracker.firebasestorage.app",
  messagingSenderId: "390386855169",
  appId: "1:390386855169:web:2aa2a32721967f5dd73f00"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app)