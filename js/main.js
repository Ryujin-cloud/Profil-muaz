
/* =========================================================
   PROFIL-MUAZ
   MAIN JAVASCRIPT
   VERSION 1.0
========================================================= */

"use strict";


// =========================================================
// 01. INITIALIZATION
// =========================================================

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    initializeTheme();
    initializeCurrentYear();
    initializeScrollEffects();

});


// =========================================================
// 02. THEME MANAGEMENT
// =========================================================

function initializeTheme() {

    const themeButton = document.getElementById("theme-toggle");
    const themeIcon = document.querySelector(".theme-toggle__icon");

    if (!themeButton) return;

    // Read saved theme
    const savedTheme = localStorage.getItem("muadz-theme");

    const initialTheme =
        savedTheme === "light" ? "light" : "dark";

    setTheme(initialTheme);


    // Theme button interaction
    themeButton.addEventListener("click", () => {

        const currentTheme =
            document.documentElement.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        setTheme(newTheme);

        localStorage.setItem("muadz-theme", newTheme);

    });


    // Apply selected theme
    function setTheme(theme) {

        document.documentElement.setAttribute(
            "data-theme",
            theme
        );

        const isLight = theme === "light";

        themeButton.setAttribute(
            "aria-pressed",
            String(isLight)
        );

        themeButton.setAttribute(
            "aria-label",
            isLight ? "Aktifkan tema gelap" : "Aktifkan tema terang"
        );

        if (themeIcon) {
            themeIcon.textContent = isLight ? "☀" : "◐";
        }

    }

}


// =========================================================
// 03. AUTOMATIC COPYRIGHT YEAR
// =========================================================

function initializeCurrentYear() {

    const yearElement =
        document.getElementById("current-year");

    if (!yearElement) return;

    yearElement.textContent =
        new Date().getFullYear();

}


// =========================================================
// 04. HEADER & SCROLL EFFECTS
// =========================================================

function initializeScrollEffects() {

    const header =
        document.getElementById("site-header");

    const backToTop =
        document.getElementById("back-to-top");


    function updateScrollState() {

        const scrollPosition = window.scrollY;

        // Header background
        if (header) {

            header.classList.toggle(
                "scrolled",
                scrollPosition > 30
            );

        }


        // Back to top button
        if (backToTop) {

            backToTop.classList.toggle(
                "visible",
                scrollPosition > 400
            );

        }

    }


    // Initial check
    updateScrollState();


    // Listen to page scrolling
    window.addEventListener(
        "scroll",
        updateScrollState,
        { passive: true }
    );

}
