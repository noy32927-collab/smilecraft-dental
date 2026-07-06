// ==========================================================
// SmileCraft Dental — front-end interactions
// 1) Mobile menu toggle
// 2) Scroll-reveal animation (skipped for prefers-reduced-motion)
// 3) Appointment form submit (demo only — no backend connected)
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile menu ---
  const menuToggle = document.getElementById('menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconMenu = document.getElementById('icon-menu');
  const iconClose = document.getElementById('icon-close');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.toggle('hidden') === false;
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      iconMenu.classList.toggle('hidden', isOpen);
      iconClose.classList.toggle('hidden', !isOpen);
    });

    // Close menu after tapping a link (mobile UX)
    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuToggle.setAttribute('aria-expanded', 'false');
        iconMenu.classList.remove('hidden');
        iconClose.classList.add('hidden');
      });
    });
  }

  // --- Scroll reveal ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealEls = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // --- Appointment form (demo submit) ---
  const form = document.getElementById('booking-form');
  const successMessage = document.getElementById('form-success');

  if (form) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      // NOTE: This is a portfolio demo. Replace with a real submission
      // (e.g. POST to a booking API or a form service like Formspree)
      // before launching a live site.
      form.reset();
      successMessage.classList.remove('hidden');
      successMessage.focus?.();
    });
  }
});
