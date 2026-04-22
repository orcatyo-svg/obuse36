// Intersection Observer for scroll-reveal
const revealElements = document.querySelectorAll('.card, .grid-quote');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // Stagger reveal within each viewport batch
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, (i % 4) * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
);

revealElements.forEach((el) => observer.observe(el));

// Sticky nav shrink on scroll
const nav = document.querySelector('.main-nav');
window.addEventListener('scroll', () => {
  nav.style.boxShadow = window.scrollY > 60
    ? '0 4px 24px rgba(0,0,0,0.3)'
    : 'none';
}, { passive: true });
