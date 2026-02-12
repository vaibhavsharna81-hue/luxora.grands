// ========================================
// PARALLAX & 3D EFFECTS
// Mouse Movement & Advanced Interactions
// ========================================

// ========================================
// MOUSE PARALLAX EFFECT
// ========================================

let mouseX = 0;
let mouseY = 0;
let currentX = 0;
let currentY = 0;

// Track mouse position
document.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth) - 0.5;
    mouseY = (e.clientY / window.innerHeight) - 0.5;
});

// Smooth animation loop
function animateParallax() {
    // Smooth interpolation
    currentX += (mouseX - currentX) * 0.1;
    currentY += (mouseY - currentY) * 0.1;

    // Apply to parallax elements
    const parallaxElements = document.querySelectorAll('.mouse-parallax');

    parallaxElements.forEach(element => {
        const speed = element.dataset.speed || 20;
        const x = currentX * speed;
        const y = currentY * speed;

        element.style.transform = `translate(${x}px, ${y}px)`;
    });

    requestAnimationFrame(animateParallax);
}

// Start animation loop
animateParallax();

// ========================================
// 3D TILT EFFECT ON CARDS
// ========================================

function init3DTilt() {
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.setProperty('--rotate-x', `${rotateX}deg`);
            card.style.setProperty('--rotate-y', `${rotateY}deg`);
        });

        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--rotate-x', '0deg');
            card.style.setProperty('--rotate-y', '0deg');
        });
    });
}

// ========================================
// FLOATING ELEMENTS
// ========================================

function initFloatingElements() {
    const floatingElements = document.querySelectorAll('.float-element');

    floatingElements.forEach((element, index) => {
        // Random delay for each element
        element.style.animationDelay = `${index * 0.5}s`;
    });
}

// ========================================
// HERO PARALLAX LAYERS
// ========================================

function initHeroParallax() {
    const hero = document.querySelector('#hero');

    if (hero) {
        window.addEventListener('scroll', () => {
            const scrolled = window.scrollY;
            const heroHeight = hero.offsetHeight;

            if (scrolled < heroHeight) {
                const layers = hero.querySelectorAll('[data-layer]');

                layers.forEach(layer => {
                    const speed = layer.dataset.layer || 0.5;
                    const yPos = scrolled * speed;

                    layer.style.transform = `translateY(${yPos}px)`;
                });
            }
        });
    }
}

// ========================================
// INITIALIZE ALL PARALLAX EFFECTS
// ========================================

window.addEventListener('load', () => {
    setTimeout(() => {
        init3DTilt();
        initFloatingElements();
        initHeroParallax();
    }, 1000);
});
