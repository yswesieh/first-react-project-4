// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

import {getAuth} from "firebase/auth";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyDQVH3BZsMO5lRIb4hfJdtTE7FWLmIvRhc",
    authDomain: "web6-b5548.firebaseapp.com",
    projectId: "web6-b5548",
    storageBucket: "web6-b5548.firebasestorage.app",
    messagingSenderId: "646843274112",
    appId: "1:646843274112:web:a9e6af4bdefe13ce2ce765",
    measurementId: "G-Q5B65G0Q63"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export const auth = getAuth(app);