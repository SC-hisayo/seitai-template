/* =============================================================
   script.js — 整体院 碧 AOI
   ============================================================= */

(function () {
  'use strict';

  /* ── DOM refs ─────────────────────────────────────────────── */
  const header    = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');
  const scrollTop = document.getElementById('scrollTop');
  const contactForm  = document.getElementById('contactForm');
  const formSuccess  = document.getElementById('formSuccess');

  /* ── Header scroll ────────────────────────────────────────── */
  function onScroll() {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 60);
    scrollTop.classList.toggle('show', y > 420);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load

  /* ── Scroll-to-top ────────────────────────────────────────── */
  scrollTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ── Mobile navigation ────────────────────────────────────── */
  navToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    navToggle.classList.toggle('open', isOpen);
    navToggle.setAttribute('aria-expanded', isOpen);
    document.body.style.overflow = isOpen ? 'hidden' : '';
  });

  function closeNav() {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  /* ── Smooth scroll for anchors ────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      closeNav();
      const offset = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ── Scroll reveal (IntersectionObserver) ─────────────────── */
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el, i, list) => {
    // Stagger siblings in same parent
    const siblings = Array.from(el.parentElement.querySelectorAll('.reveal'));
    const idx = siblings.indexOf(el);
    if (idx > 0) {
      el.style.transitionDelay = `${idx * 0.1}s`;
    }
    revealObserver.observe(el);
  });

  /* ── Counter animation ────────────────────────────────────── */
  const statNums = document.querySelectorAll('.stat-num');

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const original = el.textContent.trim();
        const numeric  = parseFloat(original.replace(/,/g, ''));
        if (isNaN(numeric)) return;

        const duration = 1400;
        const start    = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased    = 1 - Math.pow(1 - progress, 3);
          const current  = numeric * eased;

          if (numeric >= 1000) {
            el.textContent = Math.round(current).toLocaleString('ja-JP');
          } else {
            el.textContent = Math.round(current);
          }

          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = original; // restore exact text (e.g. "3,000")
          }
        }
        requestAnimationFrame(tick);
        counterObserver.unobserve(el);
      });
    },
    { threshold: 0.6 }
  );

  statNums.forEach(el => counterObserver.observe(el));

  /* ── FAQ accordion ────────────────────────────────────────── */
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn    = item.querySelector('.faq-q');
    const answer = item.querySelector('.faq-a');

    btn.addEventListener('click', () => {
      const isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Close all
      faqItems.forEach(i => {
        i.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
        i.querySelector('.faq-a').style.maxHeight = '0';
      });

      // Open this one if it was closed
      if (!isOpen) {
        btn.setAttribute('aria-expanded', 'true');
        answer.style.maxHeight = answer.scrollHeight + 'px';
      }
    });
  });

  /* ── Contact form ─────────────────────────────────────────── */
  if (contactForm) {
    contactForm.addEventListener('submit', e => {
      e.preventDefault();

      const submitBtn = contactForm.querySelector('[type="submit"]');
      submitBtn.textContent = '送信中...';
      submitBtn.disabled = true;

      // ⚠️ Replace the setTimeout below with your actual fetch/API call
      setTimeout(() => {
        contactForm.hidden = true;
        formSuccess.hidden = false;
      }, 1200);
    });
  }

  /* ── Active nav link via IntersectionObserver ─────────────── */
  const sections    = document.querySelectorAll('section[id]');
  const navAnchors  = document.querySelectorAll('.nav-links a:not(.nav-cta)');

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navAnchors.forEach(a => {
            a.style.color = a.getAttribute('href') === `#${entry.target.id}`
              ? 'var(--c-accent)'
              : '';
          });
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach(s => sectionObserver.observe(s));

})();
