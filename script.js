const weddingDate = new Date("Jan 29, 2027 19:00:00").getTime();

setInterval(() => {

    const now = new Date().getTime();

    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}, 1000);

const photos = document.querySelector(".photos");

if (photos) {
    const track = photos.querySelector(".photos-track");
    const slides = Array.from(track.querySelectorAll("img"));
    const dotsContainer = photos.querySelector(".photos-dots");
    const previousButton = photos.querySelector(".photos-prev");
    const nextButton = photos.querySelector(".photos-next");
    let currentSlide = 0;
    let slideshowTimer;

    slides.forEach((slide) => {
        slide.loading = "eager";
        slide.decoding = "async";
    });

    slides.forEach((slide, index) => {
        const dot = document.createElement("button");
        dot.type = "button";
        dot.className = "photos-dot";
        dot.setAttribute("aria-label", `Show memory ${index + 1}`);
        dot.addEventListener("click", () => showSlide(index));
        dotsContainer.appendChild(dot);
    });

    const dots = Array.from(dotsContainer.querySelectorAll(".photos-dot"));

    function showSlide(index) {
        currentSlide = (index + slides.length) % slides.length;
        track.style.transform = `translate3d(-${currentSlide * 100}%, 0, 0)`;
        dots.forEach((dot, dotIndex) => {
            dot.classList.toggle("active", dotIndex === currentSlide);
        });
    }

    function startSlideshow() {
        clearInterval(slideshowTimer);
        slideshowTimer = setInterval(() => showSlide(currentSlide + 1), 2000);
    }

    previousButton.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        startSlideshow();
    });

    nextButton.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        startSlideshow();
    });

    photos.addEventListener("mouseenter", () => clearInterval(slideshowTimer));
    photos.addEventListener("mouseleave", startSlideshow);

    showSlide(0);
    startSlideshow();
}
