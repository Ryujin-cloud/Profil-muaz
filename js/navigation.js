
/* =========================================================
   PROFIL-MUAZ
   NAVIGATION CONTROLLER
   VERSION 1.0
========================================================= */

"use strict";


document.addEventListener("DOMContentLoaded", () => {

    initializeMobileMenu();
    initializeActiveNavigation();

});


// =========================================================
// 01. MOBILE MENU
// =========================================================

function initializeMobileMenu() {

    const menuToggle = document.getElementById("menu-toggle");
    const navigation = document.getElementById("primary-navigation");

    if (!menuToggle || !navigation) return;


    // Open and close menu
    function toggleMenu(forceState) {

        const isOpen =
            typeof forceState === "boolean"
                ? forceState
                : !navigation.classList.contains("open");

        navigation.classList.toggle("open", isOpen);

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
        );

        document.body.classList.toggle(
            "menu-open",
            isOpen
        );

    }


    // Hamburger button
    menuToggle.addEventListener("click", () => {
        toggleMenu();
    });


    // Close menu when a navigation link is clicked
    navigation.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            toggleMenu(false);
        });

    });


    // Close menu when clicking outside
    document.addEventListener("click", event => {

        const clickedInsideMenu =
            navigation.contains(event.target);

        const clickedToggle =
            menuToggle.contains(event.target);

        if (!clickedInsideMenu && !clickedToggle) {
            toggleMenu(false);
        }

    });


    // Close menu with Escape key
    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            toggleMenu(false);
        }

    });


    // Close mobile menu when returning to desktop layout
    window.addEventListener("resize", () => {

        if (window.innerWidth > 760) {
            toggleMenu(false);
        }

    });

}


// =========================================================
// 02. ACTIVE NAVIGATION
// =========================================================

function initializeActiveNavigation() {

    const navigationLinks =
        document.querySelectorAll(".nav-link");

    const sections =
        document.querySelectorAll("main section[id]");

    if (!navigationLinks.length || !sections.length) return;


    // Update active navigation link
    function setActiveLink(sectionId) {

        navigationLinks.forEach(link => {

            const target =
                link.getAttribute("href");

            const isActive =
                target === `#${sectionId}`;

            link.classList.toggle(
                "active",
                isActive
            );

        });

    }


    // Use Intersection Observer to detect visible sections
    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(
            entries => {

                const visibleSections = entries
                    .filter(entry => entry.isIntersecting)
                    .sort(
                        (a, b) =>
                            b.intersectionRatio -
                            a.intersectionRatio
                    );

                if (visibleSections.length > 0) {

                    setActiveLink(
                        visibleSections[0].target.id
                    );

                }

            },
            {
                root: null,
                rootMargin: "-25% 0px -55% 0px",
                threshold: [0, 0.1, 0.25, 0.5]
            }
        );


        sections.forEach(section => {
            observer.observe(section);
        });

    } else {

        // Fallback for older browsers
        navigationLinks.forEach(link => {

            link.addEventListener("click", () => {

                const targetId =
                    link.getAttribute("href").substring(1);

                setActiveLink(targetId);

            });

        });

    }

}
