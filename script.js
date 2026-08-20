/* ==========================================================================
   CONFIGURATION PERSONNELLE
   ========================================================================== */
const CONFIG = {
    // Adresse e-mail de réception des messages du formulaire (mailto)
    contactEmail: "carolinedilamenou012@gmail.com",
    
    // Intitulés de poste pour l'animation machine à écrire dans le Hero
    animatedTitles: [
        "Community Manager",
        "Fondatrice de Happy Beauty",
        "Chargée de Communication",
        "Journaliste & Rédactrice"
    ],
    
    // Vitesse de saisie (ms)
    typeSpeed: 80,
    // Vitesse d'effacement (ms)
    eraseSpeed: 40,
    // Temps de pause quand le titre est complet (ms)
    pauseTime: 2000
};

/* ==========================================================================
   INITIALISATION
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    initTypewriter();
    initNavbar();
    initScrollReveal();
    initContactForm();
    setCurrentYear();
});

/* ==========================================================================
   ANIMATION MACHINE À ÉCRIRE (TYPEWRITER)
   ========================================================================== */
function initTypewriter() {
    const targetElement = document.getElementById("typewriter");
    if (!targetElement) return;

    let titleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentTitle = CONFIG.animatedTitles[titleIndex];

        if (isDeleting) {
            targetElement.textContent = currentTitle.substring(0, charIndex - 1);
            charIndex--;
        } else {
            targetElement.textContent = currentTitle.substring(0, charIndex + 1);
            charIndex++;
        }

        let speed = isDeleting ? CONFIG.eraseSpeed : CONFIG.typeSpeed;

        if (!isDeleting && charIndex === currentTitle.length) {
            speed = CONFIG.pauseTime;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            titleIndex = (titleIndex + 1) % CONFIG.animatedTitles.length;
            speed = 500;
        }

        setTimeout(type, speed);
    }

    type();
}

/* ==========================================================================
   NAVBAR & MENU MOBILE
   ========================================================================== */
function initNavbar() {
    const navbar = document.getElementById("navbar");
    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const links = document.querySelectorAll(".nav-links a");

    // Ombre navbar au scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 30) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
        highlightActiveSection();
    });

    // Menu Hamburger Mobile
    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", () => {
            navLinks.classList.toggle("open");
        });
    }

    // Fermeture du menu mobile au clic sur un lien
    links.forEach(link => {
        link.addEventListener("click", () => {
            if (navLinks.classList.contains("open")) {
                navLinks.classList.remove("open");
            }
        });
    });
}

// Surbrillance du lien de la section active
function highlightActiveSection() {
    const sections = document.querySelectorAll("section[id]");
    const scrollY = window.pageYOffset;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 100;
        const sectionId = current.getAttribute("id");
        const navLink = document.querySelector(`.nav-links a[href*="${sectionId}"]`);

        if (navLink) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLink.classList.add("active");
            } else {
                navLink.classList.remove("active");
            }
        }
    });
}

/* ==========================================================================
   SCROLL REVEAL (APPARITION PROGRESSIVE)
   ========================================================================== */
function initScrollReveal() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.15
    });

    document.querySelectorAll(".scroll-reveal").forEach(element => {
        observer.observe(element);
    });
}

/* ==========================================================================
   FORMULAIRE MAILTO (SANS BACKEND)
   ========================================================================== */
function initContactForm() {
    const form = document.getElementById("contactForm");
    if (!form) return;

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("name").value;
        const email = document.getElementById("email").value;
        const subject = document.getElementById("subject").value;
        const message = document.getElementById("message").value;

        // Composition du lien Mailto
        const mailtoSubject = encodeURIComponent(`[Contact Portfolio] ${subject}`);
        const mailtoBody = encodeURIComponent(
            `Nom: ${name}\n` +
            `Email: ${email}\n\n` +
            `Message:\n${message}`
        );

        const mailtoUrl = `mailto:${CONFIG.contactEmail}?subject=${mailtoSubject}&body=${mailtoBody}`;

        // Ouverture du client e-mail par défaut
        window.location.href = mailtoUrl;
    });
}

/* ==========================================================================
   ANNÉE AUTOMATIQUE FOOTER
   ========================================================================== */
function setCurrentYear() {
    const yearSpan = document.getElementById("currentYear");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
}