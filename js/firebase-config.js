import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

export const firebaseConfig = {
    apiKey: "AIzaSyAN1_4jR6t4voJDkoGbqq34wpgtoZgNGGw",
    authDomain: "portfolio-tassadit.firebaseapp.com",
    projectId: "portfolio-tassadit",
    storageBucket: "portfolio-tassadit.firebasestorage.app",
    messagingSenderId: "646877737646",
    appId: "1:646877737646:web:5bbe544f563fca49c2733f"
    
};
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);