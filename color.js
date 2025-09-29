document.addEventListener('DOMContentLoaded', () => {
    const carouselSlide = document.querySelector('.carousel-slide');
    const carouselImages = document.querySelectorAll('.carousel-slide img');
    const prevBtn = document.querySelector('.prev');
    const nextBtn = document.querySelector('.next');
    const carouselDotsContainer = document.querySelector('.carousel-dots');

    let counter = 0;
    const size = carouselImages[0].clientWidth; // Get the width of a single image
    const totalImages = carouselImages.length;
    let autoplayInterval;

    // Initialize the carousel position
    carouselSlide.style.transform = `translateX(${-size * counter}px)`;

    // --- Dot Navigation ---
    function createDots() {
        for (let i = 0; i < totalImages; i++) {
            const dot = document.createElement('span');
            dot.classList.add('dot');
            dot.setAttribute('data-index', i);
            dot.addEventListener('click', () => {
                clearInterval(autoplayInterval); // Stop autoplay on manual interaction
                counter = i;
                updateCarousel();
                startAutoplay();
            });
            carouselDotsContainer.appendChild(dot);
        }
        updateDots();
    }

    function updateDots() {
        const dots = document.querySelectorAll('.carousel-dots .dot');
        dots.forEach((dot, index) => {
            if (index === counter) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    // --- Carousel Logic ---
    function updateCarousel() {
        carouselSlide.style.transition = 'transform 0.5s ease-in-out';
        carouselSlide.style.transform = `translateX(${-size * counter}px)`;
        updateDots();
    }

    // Next button
    nextBtn.addEventListener('click', () => {
        clearInterval(autoplayInterval); // Stop autoplay on manual interaction
        if (counter >= totalImages - 1) {
            counter = 0; // Loop back to the first image
        } else {
            counter++;
        }
        updateCarousel();
        startAutoplay();
    });

    // Previous button
    prevBtn.addEventListener('click', () => {
        clearInterval(autoplayInterval); // Stop autoplay on manual interaction
        if (counter <= 0) {
            counter = totalImages - 1; // Loop to the last image
        } else {
            counter--;
        }
        updateCarousel();
        startAutoplay();
    });

    // --- Autoplay ---
    function startAutoplay() {
        clearInterval(autoplayInterval); // Clear any existing interval
        autoplayInterval = setInterval(() => {
            if (counter >= totalImages - 1) {
                counter = 0;
            } else {
                counter++;
            }
            updateCarousel();
        }, 3000); // Change image every 3 seconds
    }

    // --- Event Listeners and Initial Setup ---
    window.addEventListener('resize', () => {
        // Recalculate size if window is resized (important for responsive layouts)
        const newSize = carouselImages[0].clientWidth;
        carouselSlide.style.transform = `translateX(${-newSize * counter}px)`;
    });

    // Initial setup
    createDots();
    startAutoplay();
});