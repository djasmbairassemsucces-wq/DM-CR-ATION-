// MENU MOBILE
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", function () {
        navLinks.classList.toggle("active");
        menuToggle.textContent = navLinks.classList.contains("active") ? "✕" : "☰";
    });

    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", function () {
            navLinks.classList.remove("active");
            menuToggle.textContent = "☰";
        });
    });
}

// ANNEE AUTOMATIQUE
const yearElement = document.getElementById("year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

// FORMULAIRE DE CONTACT : PREPARATION DU MESSAGE WHATSAPP
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("name")?.value.trim() || "";
        const email = document.getElementById("email")?.value.trim() || "";
        const service = document.getElementById("service")?.value || "";
        const message = document.getElementById("message")?.value.trim() || "";

        // Numéro WhatsApp de DM Création, indicatif du Tchad inclus.
        const whatsappNumber = "23592093060";

        if (!whatsappNumber) {
            alert("Configure d'abord ton numéro WhatsApp dans script.js.");
            return;
        }

        const text = `Bonjour DM Création !

Nom : ${name}
Email : ${email}
Service demandé : ${service}

Description du projet :
${message}`;

        const url = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(text);
        window.open(url, "_blank", "noopener,noreferrer");
    });
}
