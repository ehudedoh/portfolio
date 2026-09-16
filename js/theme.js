/* ============================================================
   theme.js — dark/light + localStorage + prefers-color-scheme
   ============================================================ */
(function () {
  'use strict';

  const STORAGE_KEY = 'ee-theme';
  const root = document.documentElement;

  const getSystem = () =>
    window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';

  const stored = localStorage.getItem(STORAGE_KEY);
  const initial = stored || getSystem();
  root.setAttribute('data-theme', initial);

  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.querySelector('[data-theme-toggle]');
    if (!btn) return;

    btn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(STORAGE_KEY, next);
    });

    /* Follow system changes if user hasn't chosen */
    window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', (e) => {
      if (!localStorage.getItem(STORAGE_KEY)) {
        root.setAttribute('data-theme', e.matches ? 'light' : 'dark');
      }
    });
  });
})();