// ===================================
// Loading Spinner
// ===================================

window.addEventListener("load", () => {
    const spinner = document.getElementById("loader");

    if (spinner) {
        spinner.style.display = "none";
    }
});

// ===================================
// Sticky Navbar Shadow
// ===================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {
        navbar.classList.add("shadow");
        navbar.style.background = "#111";
    } else {
        navbar.classList.remove("shadow");
        navbar.style.background = "";
    }

});

// ===================================
// Back To Top Button
// ===================================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ===================================
// Smooth Scroll
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ===================================
// Counter Animation
// ===================================

const counters = document.querySelectorAll(".counter h2");

const runCounter = (counter) => {

    const target = Number(counter.innerText.replace(/\D/g, ""));

    let count = 0;

    const speed = target / 120;

    const update = () => {

        count += speed;

        if (count < target) {

            counter.innerText = Math.floor(count) + "+";

            requestAnimationFrame(update);

        } else {

            counter.innerText = target + "+";

        }

    };

    update();

};

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            runCounter(entry.target);

            observer.unobserve(entry.target);

        }

    });

}, { threshold: 0.5 });

counters.forEach(counter => observer.observe(counter));

// ===================================
// Fade Up Animation
// ===================================

const revealElements = document.querySelectorAll(".card,.gallery img,.timeline-item");

const reveal = () => {

    revealElements.forEach(item => {

        const top = item.getBoundingClientRect().top;

        const screenHeight = window.innerHeight;

        if (top < screenHeight - 80) {

            item.classList.add("fade-up");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();

// ===================================
// Active Navbar Link
// ===================================

const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-link").forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});

// ===================================
// Contact Form Validation
// ===================================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (name === "" || email === "" || message === "") {

            alert("Please fill in all fields.");
            return;

        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {

            alert("Please enter a valid email.");
            return;

        }

        alert("Message sent successfully!");

        form.reset();

    });

}

// ===================================
// Gallery Image Preview
// ===================================

const galleryImages = document.querySelectorAll(".gallery img");

galleryImages.forEach(img => {

    img.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.left = "0";
        overlay.style.top = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.9)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.cursor = "zoom-out";
        overlay.style.zIndex = "9999";

        const image = document.createElement("img");

        image.src = img.src;
        image.style.maxWidth = "90%";
        image.style.maxHeight = "90%";
        image.style.borderRadius = "10px";

        overlay.appendChild(image);

        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {

            overlay.remove();

        });

    });

});

// ===================================
// Current Year in Footer
// ===================================

const year = document.getElementById("year");

if (year) {

    year.textContent = new Date().getFullYear();

}

console.log("Liberation War Archive Loaded Successfully");