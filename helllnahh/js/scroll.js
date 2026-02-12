// ========================================
// SCROLL ANIMATIONS
// Intersection Observer for Reveal Effects
// ========================================

// ========================================
// INTERSECTION OBSERVER SETUP
// ========================================

const observerOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, observerOptions);

// ========================================
// OBSERVE ELEMENTS
// ========================================

function initScrollAnimations() {
    // Observe all reveal elements
    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale');

    revealElements.forEach(element => {
        observer.observe(element);
    });

    // Observe cards
    const cards = document.querySelectorAll('.glass-card, .card-3d');

    cards.forEach(card => {
        observer.observe(card);
    });
}

// ========================================
// PARALLAX SCROLL EFFECT
// ========================================

function initParallaxScroll() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;

        parallaxElements.forEach(element => {
            const speed = element.dataset.parallax || 0.5;
            const yPos = -(scrolled * speed);

            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ========================================
// INITIALIZE SCROLL EFFECTS
// ========================================

window.addEventListener('load', () => {
    setTimeout(() => {
        initScrollAnimations();
        initParallaxScroll();
    }, 500);
});
