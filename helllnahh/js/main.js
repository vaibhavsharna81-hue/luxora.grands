// ========================================
// LUXORA GRAND - MAIN JAVASCRIPT
// ========================================

const sectionNames = [
  'hero',
  'about',
  'rooms',
  'services',
  'experiences',
  'gallery',
  'pricing',
  'testimonials',
  'contact',
  'footer'
];

// ========================================
// DYNAMIC SECTION LOADER
// ========================================

async function loadSections() {
  for (const section of sectionNames) {
    try {
      const response = await fetch(`./sections/${section}.html`);
      if (!response.ok) {
        console.warn(`Failed to load section: ${section}`);
        continue;
      }

      const html = await response.text();
      const container = document.getElementById(section);
      if (container) {
        container.innerHTML = html;
      }
    } catch (error) {
      console.error(`Error loading section ${section}:`, error);
    }
  }

  // Run all JS only after sections exist
  initializeApp();
}

// ========================================
// APP INITIALIZATION
// ========================================

function initializeApp() {
  initNavigation();
  initScrollProgress();
  initMobileMenu();
  initSmoothScroll();
  handleContactForm();

  console.log('✨ Luxora Grand initialized successfully');
}

// ========================================
// NAVIGATION FUNCTIONALITY
// ========================================

function initNavigation() {
  const nav = document.getElementById('mainNav');
  const navLinks = document.querySelectorAll('.nav-link');
  const pageSections = document.querySelectorAll('.section-container');

  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 100);
  });

  window.addEventListener('scroll', () => {
    let current = '';

    pageSections.forEach(section => {
      const sectionTop = section.offsetTop;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });
}

// ========================================
// SCROLL PROGRESS INDICATOR
// ========================================

function initScrollProgress() {
  const progressBar = document.getElementById('scrollProgress');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const windowHeight =
      document.documentElement.scrollHeight - document.documentElement.clientHeight;

    const scrolled = windowHeight > 0 ? (window.scrollY / windowHeight) : 0;
    progressBar.style.transform = `scaleX(${scrolled})`;
  });
}

// ========================================
// MOBILE MENU TOGGLE
// ========================================

function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (!hamburger || !navMenu) return;

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
  });

  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      navMenu.classList.remove('active');
    });
  });
}

// ========================================
// SMOOTH SCROLL
// ========================================

function initSmoothScroll() {
  const links = document.querySelectorAll('a[href^="#"]');

  links.forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();

      const targetId = link.getAttribute('href');
      if (!targetId || targetId === '#') return;

      const targetSection = document.querySelector(targetId);
      if (!targetSection) return;

      const offsetTop = targetSection.offsetTop - 80;

      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    });
  });
}

// ========================================
// FORM HANDLING
// ========================================

function handleContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();

    const formData = new FormData(form);
    const data = Object.fromEntries(formData);

    console.log('Form submitted:', data);
    alert('Thank you for your inquiry! We will contact you shortly.');
    form.reset();
  });
}

// ========================================
// START APP
// ========================================

document.addEventListener('DOMContentLoaded', loadSections);
