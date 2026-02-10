/**
 * Portfolio - Main JavaScript
 * Handles: theme toggle, scroll progress, back-to-top, reveal animations, mobile nav
 */

(function () {
  'use strict';

  // --- Theme (dark/light) with localStorage ---
  const THEME_KEY = 'portfolio-theme';
  const themeToggle = document.getElementById('themeToggle');
  const html = document.documentElement;

  function getPreferredTheme() {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
    return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  }

  function setTheme(theme) {
    html.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);
  }

  function initTheme() {
    setTheme(getPreferredTheme());
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const current = html.getAttribute('data-theme') || 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  initTheme();

  // --- Scroll progress bar ---
  const scrollProgress = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!scrollProgress) return;
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const percent = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    scrollProgress.style.width = percent + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // --- Back to top ---
  const backToTop = document.getElementById('backToTop');
  const scrollThreshold = 400;

  function toggleBackToTop() {
    if (!backToTop) return;
    if (window.scrollY > scrollThreshold) {
      backToTop.classList.add('visible');
    } else {
      backToTop.classList.remove('visible');
    }
  }

  if (backToTop) {
    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    backToTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  toggleBackToTop();

  // --- Scroll-triggered reveal animations ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealOffset = 80;
  const revealRootMargin = '0px 0px -80px 0px';

  function revealOnScroll() {
    revealElements.forEach(function (el) {
      const rect = el.getBoundingClientRect();
      const inView = rect.top < window.innerHeight - revealOffset;
      if (inView) {
        el.classList.add('revealed');
      }
    });
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
          }
        });
      },
      { rootMargin: revealRootMargin, threshold: 0.1 }
    );
    revealElements.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    window.addEventListener('scroll', revealOnScroll, { passive: true });
    revealOnScroll();
  }

  // --- Mobile navigation toggle ---
  const navToggle = document.getElementById('navToggle');
  const navList = document.getElementById('navList');

  if (navToggle && navList) {
    navToggle.addEventListener('click', function () {
      const isOpen = navList.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close menu when clicking a nav link (smooth scroll then close)
    navList.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        navList.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // --- Optional: close mobile menu on resize to desktop ---
  window.addEventListener('resize', function () {
    if (navList && window.innerWidth > 768) {
      navList.classList.remove('open');
      if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
    }
  });
})();
