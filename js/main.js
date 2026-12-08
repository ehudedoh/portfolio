/* ============================================================
   main.js — easter egg (contenu : js/data.js)
   ============================================================ */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', () => {
    let buffer = '';
    let timer = null;
    const egg = document.querySelector('[data-egg]');
    window.addEventListener('keydown', (e) => {
      if (e.key.length !== 1) return;
      buffer = (buffer + e.key.toLowerCase()).slice(-2);
      clearTimeout(timer);
      timer = setTimeout(() => { buffer = ''; }, 1200);
      if (buffer === 'eh' && egg) {
        egg.classList.add('is-visible');
        egg.setAttribute('aria-hidden', 'false');
        setTimeout(() => {
          egg.classList.remove('is-visible');
          egg.setAttribute('aria-hidden', 'true');
        }, 2600);
        buffer = '';
      }
    });
  });
})();
