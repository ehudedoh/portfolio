/* ============================================================
   navigation.js — sticky nav, mobile menu, active section
   ============================================================ */
(function () {
  'use strict';

  const nav = document.querySelector('[data-nav]');
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-menu]');
  const navLinks = document.querySelectorAll('[data-nav-link]');
  const menuLinks = document.querySelectorAll('[data-menu-link]');
  const progress = document.querySelector('[data-scroll-progress]');

  /* --- Sticky compact nav --- */
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY || document.documentElement.scrollTop;
    if (y > 20) nav.classList.add('is-scrolled');
    else nav.classList.remove('is-scrolled');

    /* hide on scroll down, show on scroll up (only after 400px) */
    if (y > 400 && y > lastY + 6) nav.style.transform = 'translateY(-100%)';
    else nav.style.transform = 'translateY(0)';
    lastY = y;

    /* scroll progress */
    const h = document.documentElement.scrollHeight - window.innerHeight;
    if (progress && h > 0) progress.style.width = ((y / h) * 100) + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* --- Mobile menu --- */
  const openMenu = () => {
    menu.classList.add('is-open');
    menu.setAttribute('aria-hidden', 'false');
    toggle.setAttribute('aria-expanded', 'true');
    toggle.setAttribute('aria-label', window.t('menu.close'));
    document.body.style.overflow = 'hidden';
  };
  const closeMenu = () => {
    menu.classList.remove('is-open');
    menu.setAttribute('aria-hidden', 'true');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', window.t('menu.open'));
    document.body.style.overflow = '';
  };
  toggle?.addEventListener('click', () => {
    menu.classList.contains('is-open') ? closeMenu() : openMenu();
  });
  menuLinks.forEach(a => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
  });
  window.addEventListener('site-language-change', () => {
    toggle?.setAttribute('aria-label', window.t(menu.classList.contains('is-open') ? 'menu.close' : 'menu.open'));
  });

  /* --- Active section highlight --- */
  const sections = [...document.querySelectorAll('section[id]')];
  if ('IntersectionObserver' in window && sections.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(l => {
            l.classList.toggle('is-active', l.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(s => io.observe(s));
  }
})();