/* ==========================================
   HARIKA VARMA — PORTFOLIO JAVASCRIPT
   Vanilla JavaScript
   ========================================== */

document.documentElement.classList.add("js-enabled");

document.addEventListener("DOMContentLoaded", () => {

    /* ---------- THEME TOGGLE ---------- */

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    const savedTheme = localStorage.getItem("portfolio-theme");

    const systemPrefersDark = window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

    const initialTheme = savedTheme || (
        systemPrefersDark ? "dark" : "light"
    );

    function applyTheme(theme) {

        document.documentElement.setAttribute("data-theme", theme);

        if (theme === "dark") {

            themeIcon.textContent = "☼";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to light theme"
            );

        } else {

            themeIcon.textContent = "◐";

            themeToggle.setAttribute(
                "aria-label",
                "Switch to dark theme"
            );

        }

        const themeColor = document.querySelector(
            'meta[name="theme-color"]'
        );

        if (themeColor) {
            themeColor.setAttribute(
                "content",
                theme === "dark" ? "#121815" : "#F6F1E7"
            );
        }

    }

    applyTheme(initialTheme);

    themeToggle.addEventListener("click", () => {

        const currentTheme = document.documentElement.getAttribute(
            "data-theme"
        );

        const newTheme = currentTheme === "dark"
            ? "light"
            : "dark";

        applyTheme(newTheme);

        localStorage.setItem("portfolio-theme", newTheme);

    });


    /* ---------- MOBILE NAVIGATION ---------- */

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    const navItems = navLinks.querySelectorAll("a");

    function closeMenu() {

        navLinks.classList.remove("active");

        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    }

    function openMenu() {

        navLinks.classList.add("active");

        menuToggle.classList.add("active");

        menuToggle.setAttribute("aria-expanded", "true");

        menuToggle.setAttribute(
            "aria-label",
            "Close navigation menu"
        );

    }

    menuToggle.addEventListener("click", () => {

        const isOpen = navLinks.classList.contains("active");

        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }

    });

    navItems.forEach((link) => {

        link.addEventListener("click", () => {
            closeMenu();
        });

    });

    document.addEventListener("keydown", (event) => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });

    window.addEventListener("resize", () => {

        if (window.innerWidth > 760) {
            closeMenu();
        }

    });


    /* ---------- SCROLL REVEAL ---------- */

    const revealElements = document.querySelectorAll(".reveal");

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {

        revealElements.forEach((element) => {
            element.classList.add("visible");
        });

    } else {

        const revealObserver = new IntersectionObserver(
            (entries, observer) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }
        );

        revealElements.forEach((element) => {

            revealObserver.observe(element);

        });

    }


    /* ---------- CURRENT YEAR ---------- */

    const currentYear = document.getElementById("currentYear");

    currentYear.textContent = new Date().getFullYear();


    /* ---------- ACTIVE NAVIGATION ---------- */

    const sections = document.querySelectorAll(
        "main section[id]"
    );

    const navLinksArray = Array.from(
        navLinks.querySelectorAll("a")
    );

    if ("IntersectionObserver" in window) {

        const sectionObserver = new IntersectionObserver(
            (entries) => {

                entries.forEach((entry) => {

                    if (entry.isIntersecting) {

                        const currentSection = entry.target.id;

                        navLinksArray.forEach((link) => {

                            const linkTarget = link.getAttribute("href");

                            if (linkTarget === `#${currentSection}`) {

                                link.setAttribute(
                                    "aria-current",
                                    "location"
                                );

                            } else {

                                link.removeAttribute("aria-current");

                            }

                        });

                    }

                });

            },
            {
                rootMargin: "-25% 0px -60% 0px"
            }
        );

        sections.forEach((section) => {

            sectionObserver.observe(section);

        });

    }

});