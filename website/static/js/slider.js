
const slides = document.querySelectorAll(".hero-slide");

let currentSlide = 0;

function changeSlide() {
    if (slides.length === 0) return;

    slides[currentSlide].classList.remove("active");

    currentSlide = (currentSlide + 1) % slides.length;

    slides[currentSlide].classList.add("active");
}

// Change image every 4 seconds
if (slides.length > 1) {
    setInterval(changeSlide, 4000);
}

const testimonials = [
    {
        quote: "The real-time tracking feature was very helpful. We could monitor progress anytime. Highly recommended construction partner.",
        name: "Karthik Iyer",
        role: "Residential Construction – Chennai",
        image: "/static/images/h1.png"
    },
    {
        quote: "The pricing was transparent and there were no hidden charges. The project was completed on time and the finishing quality was excellent.",
        name: "Priya Sharma",
        role: "Villa Construction – Bangalore",
        image: "/static/images/h2.png"
    },
    {
        quote: "Their team handled everything from design to approvals. Professional engineers and smooth execution made the entire process stress-free.",
        name: "Arjun Mehta",
        role: "Commercial Office Space – Hyderabad",
        image: "/static/images/h3.png"
    },
    {
        quote: "We are extremely happy with the construction quality and the professional support provided by the team throughout our project.",
        name: "Nikhil Rao",
        role: "Residential Construction – Delhi",
        image: "/static/images/h4.png"
    }
];

/* =================================
   TESTIMONIAL AUTO SLIDER
================================= */

document.addEventListener("DOMContentLoaded", function () {

    const track = document.getElementById("testimonialTrack");
    const prev = document.getElementById("testimonialPrev");
    const next = document.getElementById("testimonialNext");
    const dotsContainer = document.getElementById("testimonialDots");

    if (!track || !prev || !next || !dotsContainer) return;

    const cards = track.querySelectorAll(".testimonial-card");
    const dots = dotsContainer.querySelectorAll("span");

    let currentIndex = 0;
    let autoSlide;

    function showSlide(index) {

        currentIndex = (index + cards.length) % cards.length;

        track.style.transform =
            `translateX(-${currentIndex * 100}%)`;

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentIndex);
        });
    }

    function startAutoSlide() {
        clearInterval(autoSlide);

        autoSlide = setInterval(function () {
            showSlide(currentIndex + 1);
        }, 4000);
    }

    next.addEventListener("click", function () {
        showSlide(currentIndex + 1);
        startAutoSlide();
    });

    prev.addEventListener("click", function () {
        showSlide(currentIndex - 1);
        startAutoSlide();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", function () {
            showSlide(index);
            startAutoSlide();
        });
    });

    showSlide(0);
    startAutoSlide();

});
