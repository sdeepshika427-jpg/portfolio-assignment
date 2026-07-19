/*
==========================================================
Responsive Navbar
----------------------------------------------------------
Features:
1. Hamburger menu toggle
2. Close menu after clicking a navigation link
3. Sticky navigation support
4. Active navigation highlighting
5. Smooth scrolling
6. Accessibility (ARIA attributes)
==========================================================
*/

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // Select Elements
    // ==========================================

    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll(".nav-link");
    const header = document.querySelector(".header");

    // ==========================================
    // Toggle Mobile Menu
    // ==========================================

    if (hamburger && navLinks) {

        hamburger.addEventListener("click", () => {

            hamburger.classList.toggle("active");
            navLinks.classList.toggle("active");

            const expanded = hamburger.classList.contains("active");

            hamburger.setAttribute("aria-expanded", expanded);

        });

    }

    // ==========================================
    // Close Mobile Menu After Clicking a Link
    // ==========================================

    navItems.forEach(link => {

        link.addEventListener("click", () => {

            if (navLinks.classList.contains("active")) {

                navLinks.classList.remove("active");
                hamburger.classList.remove("active");
                hamburger.setAttribute("aria-expanded", "false");

            }

        });

    });

    // ==========================================
    // Smooth Scrolling
    // ==========================================

    navItems.forEach(link => {

        link.addEventListener("click", function (event) {

            const targetId = this.getAttribute("href");

            // Ignore external pages
            if (!targetId.startsWith("#")) return;

            event.preventDefault();

            const targetSection = document.querySelector(targetId);

            if (!targetSection) return;

            const headerHeight = header.offsetHeight;

            const targetPosition =
                targetSection.offsetTop - headerHeight;

            window.scrollTo({

                top: targetPosition,
                behavior: "smooth"

            });

        });

    });

    // ==========================================
    // Active Navigation Highlight
    // ==========================================

    const sections = document.querySelectorAll("section");

    function updateActiveLink() {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop =
                section.offsetTop - header.offsetHeight - 100;

            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {

                currentSection = section.getAttribute("id");

            }

        });

        navItems.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href === `#${currentSection}`) {

                link.classList.add("active");

            }

        });

    }

    window.addEventListener("scroll", updateActiveLink);

    updateActiveLink();

    // ==========================================
    // Close Menu When Clicking Outside
    // ==========================================

    document.addEventListener("click", (event) => {

        const clickInsideNavbar =
            navLinks.contains(event.target) ||
            hamburger.contains(event.target);

        if (
            !clickInsideNavbar &&
            navLinks.classList.contains("active")
        ) {

            navLinks.classList.remove("active");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");

        }

    });

    // ==========================================
    // Close Menu on Window Resize
    // ==========================================

    window.addEventListener("resize", () => {

        if (window.innerWidth > 768) {

            navLinks.classList.remove("active");
            hamburger.classList.remove("active");
            hamburger.setAttribute("aria-expanded", "false");

        }

    });

});