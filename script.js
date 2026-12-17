
document.addEventListener("DOMContentLoaded", () => {

    // =====================================
    // ELEMENTS
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");
    const navItems = document.querySelectorAll("#navLinks a");
    const year = document.getElementById("year");


    // =====================================
    // MOBILE NAVIGATION
    // =====================================

    function openMenu() {
        navLinks.classList.add("active");
        menuToggle.classList.add("active");
        document.body.classList.add("menu-open");

        menuToggle.setAttribute("aria-expanded", "true");
    }

    function closeMenu() {
        navLinks.classList.remove("active");
        menuToggle.classList.remove("active");
        document.body.classList.remove("menu-open");

        menuToggle.setAttribute("aria-expanded", "false");
    }

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", () => {

            const isOpen = navLinks.classList.contains("active");

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }

        });


        // Close after clicking a navigation link

        navItems.forEach(link => {

            link.addEventListener("click", () => {
                closeMenu();
            });

        });


        // Close when clicking outside

        document.addEventListener("click", event => {

            const clickedInsideMenu = navLinks.contains(event.target);
            const clickedToggle = menuToggle.contains(event.target);

            if (!clickedInsideMenu && !clickedToggle) {
                closeMenu();
            }

        });


        // Close with Escape key

        document.addEventListener("keydown", event => {

            if (event.key === "Escape") {
                closeMenu();
            }

        });


        // Reset navigation on desktop

        window.addEventListener("resize", () => {

            if (window.innerWidth > 760) {
                closeMenu();
            }

        });

    }


    // =====================================
    // DYNAMIC COPYRIGHT YEAR
    // =====================================

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // =====================================
    // SMOOTH SECTION SCROLLING
    // =====================================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function(event) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (!target) return;

            event.preventDefault();

            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        });

    });


    // =====================================
    // IMAGE ERROR HANDLING
    // =====================================

    document.querySelectorAll("img").forEach(img => {

        img.addEventListener("error", () => {

            console.warn("Image failed to load:", img.src);

            img.style.backgroundColor = "#d8cbb4";
            img.style.objectFit = "contain";

        });

    });


    // =====================================
    // HERO BACKGROUND IMAGE CHECK
    // =====================================

    const heroImage = new Image();

    heroImage.onerror = () => {
        console.warn("Hero background image could not load.");
    };

    heroImage.src = "images/hero.jpg";


    // =====================================
    // CURRENT YEAR COMPLETE
    // =====================================

    console.log("Jo-Co Oil & Lube website loaded successfully.");

});
