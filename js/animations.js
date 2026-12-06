
/* =========================================================
   PROFIL-MUAZ
   ANIMATION CONTROLLER
   VERSION 1.0
========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    initializeScrollReveal();
    initializeSmoothScroll();

});


// =========================================================
// 01. SCROLL REVEAL
// =========================================================

function initializeScrollReveal() {

    const revealElements =
        document.querySelectorAll("[data-reveal]");

    if (!revealElements.length) return;


    // Respect device accessibility preferences
    const reducedMotion =
        window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

    if (reducedMotion) {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

        return;

    }


    // Check browser support
    if (!("IntersectionObserver" in window)) {

        revealElements.forEach(element => {
            element.classList.add("revealed");
        });

        return;

    }


    // Create observer
    const observer = new IntersectionObserver(
        (entries, currentObserver) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    // Stop observing after reveal
                    currentObserver.unobserve(entry.target);

                }

            });

        },
        {
            root: null,
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );


    // Observe all reveal elements
    revealElements.forEach(element => {
        observer.observe(element);
    });

}


// =========================================================
// 02. SMOOTH SCROLL
// =========================================================

function initializeSmoothScroll() {

    const internalLinks =
        document.querySelectorAll('a[href^="#"]');


    internalLinks.forEach(link => {

        link.addEventListener("click", event => {

            const targetId =
                link.getAttribute("href");

            // Ignore empty anchors
            if (!targetId || targetId === "#") return;

            const targetElement =
                document.querySelector(targetId);

            if (!targetElement) return;

            // Respect reduced motion settings
            const reducedMotion =
                window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;

            event.preventDefault();

            targetElement.scrollIntoView({
                behavior: reducedMotion ? "auto" : "smooth",
                block: "start"
            });

        });

    });

}


// =========================================================
// 03. BACK TO TOP
// =========================================================

function initializeBackToTop() {

    const backToTop =
        document.getElementById("back-to-top");

    if (!backToTop) return;


    backToTop.addEventListener("click", () => {

        const reducedMotion =
            window.matchMedia(
                "(prefers-reduced-motion: reduce)"
            ).matches;

        window.scrollTo({
            top: 0,
            behavior: reducedMotion ? "auto" : "smooth"
        });

    });

}


// Initialize back to top
document.addEventListener("DOMContentLoaded", () => {

    initializeBackToTop();

});
