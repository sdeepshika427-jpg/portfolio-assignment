/*
==========================================================
Main JavaScript File
----------------------------------------------------------
Features:
1. Scroll-to-top button
2. Fade-in animations on scroll
3. Reveal elements using Intersection Observer
4. Smooth user interactions
5. Cross-browser compatible
==========================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // ======================================================
    // Scroll To Top Button
    // ======================================================

    const scrollTopBtn = document.getElementById("scrollTopBtn");

    function toggleScrollButton() {

        if (window.scrollY > 300) {
            scrollTopBtn.classList.add("show");
        } else {
            scrollTopBtn.classList.remove("show");
        }

    }

    window.addEventListener("scroll", toggleScrollButton);

    if (scrollTopBtn) {

        scrollTopBtn.addEventListener("click", () => {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    // ======================================================
    // Reveal Animation
    // ======================================================

    const revealElements = document.querySelectorAll(
        ".section-title, .hero-content, .hero-image, .about-image, .about-content, .skill-card, .timeline-card, .project-card, .contact-wrapper"
    );

    revealElements.forEach(element => {

        element.style.opacity = "0";
        element.style.transform = "translateY(40px)";
        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

    });

    const observer = new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";
                    entry.target.style.transform = "translateY(0)";

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    revealElements.forEach(element => {

        observer.observe(element);

    });

    // ======================================================
    // Button Hover Ripple Effect
    // ======================================================

    const buttons = document.querySelectorAll(".btn");

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transition = "all .3s ease";

        });

    });

    // ======================================================
    // Current Year in Footer (Optional)
    // ======================================================

    const copyright = document.querySelector(".copyright p");

    if (copyright) {

        const year = new Date().getFullYear();

        copyright.innerHTML =
            `&copy; ${year} Your Name. All Rights Reserved.`;

    }

    // ======================================================
    // Image Hover Animation
    // ======================================================

    const projectCards = document.querySelectorAll(".project-card");

    projectCards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            const image = card.querySelector("img");

            if (image) {
                image.style.transform = "scale(1.05)";
                image.style.transition = "transform .5s ease";
            }

        });

        card.addEventListener("mouseleave", () => {

            const image = card.querySelector("img");

            if (image) {
                image.style.transform = "scale(1)";
            }

        });

    });

    // ======================================================
    // Active Focus Style for Keyboard Users
    // ======================================================

    const focusableElements = document.querySelectorAll(
        "a, button, input, textarea"
    );

    focusableElements.forEach(element => {

        element.addEventListener("focus", () => {

            element.style.outline = "3px solid rgba(37,99,235,0.35)";
            element.style.outlineOffset = "3px";

        });

        element.addEventListener("blur", () => {

            element.style.outline = "none";

        });

    });

    // ======================================================
    // Console Message
    // ======================================================

    console.log(
        "%cPortfolio Loaded Successfully!",
        "color:#2563eb;font-size:16px;font-weight:bold;"
    );

});