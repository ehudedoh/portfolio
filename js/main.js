/* ============================================================
   main.js — bootstrap, system status, currently building
   ============================================================ */
(function () {
  'use strict';

  const CONFIG = {
    status: 'ONLINE',              // 'ONLINE' | 'BUILDING'
    currentlyBuilding: 'AGROBOT V1 — Agricultural robotics prototype'
  };

  document.addEventListener('DOMContentLoaded', () => {
    /* System status (nav) */
    const statusText = document.querySelector('[data-status-text]');
    if (statusText) statusText.textContent = CONFIG.status;

    /* Currently building (hero foot) */
    const cb = document.querySelector('[data-currently-building]');
    if (cb) cb.textContent = 'Currently building · ' + CONFIG.currentlyBuilding;

    /* Easter egg: type "EH" */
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