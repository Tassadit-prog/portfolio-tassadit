import { auth } from "./firebase-config.js";

import {
    onAuthStateChanged,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Vérifier si l'utilisateur est connecté
onAuthStateChanged(auth, (user) => {
    const emailAutorise = "zouaouisassa@gmail.com";

    if (!user || user.email !== emailAutorise) {
    window.location.replace("login.html");
    }
});

// Déconnexion
const logoutButton = document.getElementById("logout-button");

logoutButton.addEventListener("click", async () => {
    try {
        await signOut(auth);
        window.location.href = "login.html";
    } catch (error) {
        console.error("Erreur de déconnexion :", error);
    }
});