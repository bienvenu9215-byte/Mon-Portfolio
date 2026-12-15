```javascript
"use strict";

document.addEventListener("DOMContentLoaded", function () {

    // MENU DE NAVIGATION MOBILE
    const menuToggle = document.getElementById("menu-toggle");
    const navLinks = document.getElementById("nav-links");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {
            const isOpen = navLinks.classList.toggle("active");

            menuToggle.setAttribute("aria-expanded", String(isOpen));
            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Fermer le menu" : "Ouvrir le menu"
            );

            menuToggle.textContent = isOpen ? "✕" : "☰";
        });

        // Fermer le menu après avoir sélectionné une rubrique
        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {
                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");

                menuToggle.textContent = "☰";
            });

        });

        // Fermer le menu si l'utilisateur clique en dehors
        document.addEventListener("click", function (event) {

            const clickInsideMenu = navLinks.contains(event.target);
            const clickOnButton = menuToggle.contains(event.target);

            if (!clickInsideMenu && !clickOnButton) {
                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");

                menuToggle.textContent = "☰";
            }

        });

        // Fermer le menu lorsque l'écran repasse en grand format
        window.addEventListener("resize", function () {

            if (window.innerWidth > 760) {
                navLinks.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");
                menuToggle.setAttribute("aria-label", "Ouvrir le menu");

                menuToggle.textContent = "☰";
            }

        });

    }

    // ANNÉE AUTOMATIQUE DANS LE PIED DE PAGE
    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

});
```
