// Mobile Menu Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const nav = document.querySelector('.nav');

mobileToggle.addEventListener('click', () => {
  nav.classList.toggle('active');
});

// Hero Image Slider
const heroImages = document.querySelectorAll('.hero-img');
let currentImageIndex = 0;

function changeHeroImage() {
  heroImages[currentImageIndex].classList.remove('active');
  currentImageIndex = (currentImageIndex + 1) % heroImages.length;
  heroImages[currentImageIndex].classList.add('active');
}

// Change image every 4 seconds
setInterval(changeHeroImage, 4000);

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Animation on scroll
const fadeElements = document.querySelectorAll('.product, .section-title, .hero-content');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

fadeElements.forEach(el => {
  el.style.opacity = 0;
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  observer.observe(el);
});

// Prevent FOUC on load
window.addEventListener('load', () => {
  document.querySelectorAll('.hero-title, .hero-subtitle').forEach(el => {
    el.style.opacity = 1;
    el.style.transform = 'translateY(0)';
  });
});