import { auth } from "./firebase-config.js";
import emailjs from "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/+esm";
import {
    signInWithEmailAndPassword,
    signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const loginForm = document.getElementById("login-form");
const message = document.getElementById("login-message");

if (loginForm) {
    loginForm.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;

        try {
         const userCredential = await signInWithEmailAndPassword(auth, email, password);

if (userCredential.user.email !== "zouaouisassa@gmail.com") {
    await signOut(auth);
    throw new Error("Accès non autorisé");
}

window.location.href = "private.html";  

        } catch (error) {
            message.textContent = "Erreur : vérifie ton e-mail et ton mot de passe.";
            message.style.color = "red";
            console.error(error);
        }
    });
}
const contactForm = document.getElementById("contact-form");
const contactStatus = document.getElementById("contact-status");

if (contactForm) {
    contactForm.addEventListener("submit", async (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

        if (!emailValid) {
            contactStatus.textContent = "Adresse e-mail invalide.";
            contactStatus.style.color = "red";
            return;
        }

        contactStatus.textContent = "Envoi en cours...";
        contactStatus.style.color = "blue";

        try {
            if (!window.emailjs) {
                throw new Error("EmailJS n'est pas chargé.");
            }

            await window.emailjs.send(
                "service_3z66h4l",
                "template_tz2kqzs",
                { name, email, subject, message },
                { publicKey: "7koCYb9Dda3GsM2ut" }
            );

            contactStatus.textContent = "Message envoyé avec succès !";
            contactStatus.style.color = "green";
            contactForm.reset();

        } catch (error) {
            console.error("Erreur EmailJS :", error);
            contactStatus.textContent = "Échec de l'envoi. Vérifie la configuration EmailJS.";
            contactStatus.style.color = "red";
        }
    });
}
// Changement de langue FR / EN
const languageToggle = document.getElementById("language-toggle");

let currentLanguage = "fr";

const translations = {
    fr: {
        "language-toggle": "EN",
        "nav-home": "Accueil",
        "nav-about": "À propos",
        "nav-education": "Formation",
        "nav-skills": "Compétences",
        "nav-experience": "Expériences",
        "nav-projects": "Projets",
        "nav-contact": "Contact"
    },
    en: {
        "language-toggle": "FR",
        "nav-home": "Home",
        "nav-about": "About",
        "nav-education": "Education",
        "nav-skills": "Skills",
        "nav-experience": "Experience",
        "nav-projects": "Projects",
        "nav-contact": "Contact"
    }
};

if (languageToggle) {
    languageToggle.addEventListener("click", () => {
        currentLanguage = currentLanguage === "fr" ? "en" : "fr";

        Object.entries(translations[currentLanguage]).forEach(([id, text]) => {
            const element = document.getElementById(id);
            if (element) element.textContent = text;
        });
    });
}
// MENU HAMBURGER POUR MOBILE

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        document.body.classList.toggle("menu-open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            document.body.classList.remove("menu-open");
        });
    });
    // ANIMATIONS AU DÉFILEMENT DE LA PAGE
const elementsToReveal = document.querySelectorAll(
   ".about, .education, .skills, .experiences, #projets, .contact, .project-card"
);

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

elementsToReveal.forEach((element) => {
    element.classList.add("reveal");
    revealObserver.observe(element);
});
// FILTRAGE DES PROJETS
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        filterButtons.forEach((btn) => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const filter = button.getAttribute("data-filter");

        projectCards.forEach((card) => {
            const category = card.getAttribute("data-category");

            if (filter === "all" || filter === category) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});
}