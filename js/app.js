/* ============================================
   E-LEARN — App (Dark mode, Scroll Reveal,
   Stats Counter, FAQ Accordion, Testimonials)
   ============================================ */

(function () {
  'use strict';

  /* ═══════════════════════════════════════════
     DARK / LIGHT THEME TOGGLE
     ═══════════════════════════════════════════ */
  const themeToggle = document.getElementById('theme-toggle');
  const html = document.documentElement;

  // Load saved preference or default to dark
  const savedTheme = localStorage.getItem('learnverse-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme');
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('learnverse-theme', next);
    });
  }

  /* ═══════════════════════════════════════════
     SCROLL REVEAL (Intersection Observer)
     ═══════════════════════════════════════════ */
  function initScrollReveal() {
    const revealElements = document.querySelectorAll('[data-reveal], [data-reveal-stagger]');

    if (!revealElements.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  }

  /* ═══════════════════════════════════════════
     STATS COUNTER ANIMATION
     ═══════════════════════════════════════════ */
  function initStatsCounter() {
    const statsSection = document.getElementById('stats-bar');
    if (!statsSection) return;

    const counters = statsSection.querySelectorAll('[data-count]');
    let animated = false;

    function animateCounters() {
      if (animated) return;

      counters.forEach(counter => {
        const target = parseInt(counter.dataset.count, 10);
        const duration = 2000;
        const startTime = performance.now();

        function update(currentTime) {
          const elapsed = currentTime - startTime;
          const progress = Math.min(elapsed / duration, 1);

          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = Math.round(eased * target);

          counter.textContent = current.toLocaleString();

          if (progress < 1) {
            requestAnimationFrame(update);
          }
        }

        requestAnimationFrame(update);
      });

      animated = true;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(statsSection);
  }

  /* ═══════════════════════════════════════════
     FAQ ACCORDION
     ═══════════════════════════════════════════ */
  function initAccordion() {
    const accordion = document.getElementById('faq-accordion');
    if (!accordion) return;

    const items = accordion.querySelectorAll('.accordion__item');

    items.forEach(item => {
      const header = item.querySelector('.accordion__header');
      const body = item.querySelector('.accordion__body');
      const content = item.querySelector('.accordion__content');

      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');

        // Close all other items first
        items.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('open');
            otherItem.querySelector('.accordion__header').setAttribute('aria-expanded', 'false');
            otherItem.querySelector('.accordion__body').style.maxHeight = '0';
          }
        });

        // Toggle current item
        if (isOpen) {
          item.classList.remove('open');
          header.setAttribute('aria-expanded', 'false');
          body.style.maxHeight = '0';
        } else {
          item.classList.add('open');
          header.setAttribute('aria-expanded', 'true');
          body.style.maxHeight = content.scrollHeight + 'px';
        }
      });
    });
  }

  /* ═══════════════════════════════════════════
     TESTIMONIALS CAROUSEL NAV
     ═══════════════════════════════════════════ */
  function initTestimonials() {
    const track = document.getElementById('testimonials-track');
    const prevBtn = document.getElementById('testimonials-prev');
    const nextBtn = document.getElementById('testimonials-next');

    if (!track || !prevBtn || !nextBtn) return;

    const scrollAmount = 380;

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    // Keyboard arrow support when focused
    track.setAttribute('tabindex', '0');
    track.setAttribute('role', 'region');
    track.setAttribute('aria-label', 'Testimonials carousel');

    track.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else if (e.key === 'ArrowRight') {
        track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    });
  }

  /* ═══════════════════════════════════════════
     SMOOTH SCROLL FOR ANCHOR LINKS
     ═══════════════════════════════════════════ */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;

        const targetEl = document.querySelector(targetId);
        if (targetEl) {
          e.preventDefault();
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    });
  }

  /* ═══════════════════════════════════════════
     CTA FORM FEEDBACK
     ═══════════════════════════════════════════ */
  function initCTAForm() {
    const form = document.getElementById('cta-form');
    if (!form) return;

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      const btn = form.querySelector('button');

      if (input && input.value.trim()) {
        btn.textContent = '✓ Subscribed!';
        btn.style.background = 'var(--clr-success)';
        btn.style.color = '#fff';
        input.value = '';

        setTimeout(() => {
          btn.textContent = 'Get Started Free';
          btn.style.background = '';
          btn.style.color = '';
        }, 3000);
      }
    });

    // Also handle footer newsletter
    const footerForm = document.querySelector('.footer__newsletter-form');
    if (footerForm) {
      footerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const input = footerForm.querySelector('input');
        const btn = footerForm.querySelector('button');

        if (input && input.value.trim()) {
          btn.textContent = '✓';
          btn.style.background = 'var(--clr-success)';
          input.value = '';

          setTimeout(() => {
            btn.textContent = '→';
            btn.style.background = '';
          }, 3000);
        }
      });
    }
  }

  /* ═══════════════════════════════════════════
     INITIALIZE ALL
     ═══════════════════════════════════════════ */
  document.addEventListener('DOMContentLoaded', () => {
    initScrollReveal();
    initStatsCounter();
    initAccordion();
    initTestimonials();
    initSmoothScroll();
    initCTAForm();
  });
})();
