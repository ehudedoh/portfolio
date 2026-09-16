/* ============================================================
   contact.js — validation + states (idle/sending/success/error)
   Endpoint is a placeholder; wire it up when a backend is ready.
   ============================================================ */
(function () {
  'use strict';

  const form = document.querySelector('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector('[data-form-status]');
  const submitBtn = form.querySelector('[data-contact-submit]');
  const submitLabel = form.querySelector('[data-contact-label]');

  /* ---- Placeholder endpoint ---- */
  const ENDPOINT = null; // e.g. 'https://formspree.io/f/xxxx'

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const setError = (name, msg) => {
    const field = form.querySelector(`[name="${name}"]`)?.closest('.field');
    const err = form.querySelector(`[data-err="${name}"]`);
    if (field) field.classList.toggle('has-error', !!msg);
    if (err) err.textContent = msg || '';
  };

  const validate = (data) => {
    let ok = true;
    if (!data.name || data.name.trim().length < 2) { setError('name', 'Please enter your name.'); ok = false; }
    else setError('name', '');

    if (!EMAIL_RE.test(data.email || '')) { setError('email', 'Please enter a valid email.'); ok = false; }
    else setError('email', '');

    if (!data.message || data.message.trim().length < 10) { setError('message', 'Message should be at least 10 characters.'); ok = false; }
    else setError('message', '');

    return ok;
  };

  const setState = (state, msg = '') => {
    form.dataset.state = state;
    if (submitBtn) submitBtn.disabled = state === 'sending';
    if (submitLabel) {
      submitLabel.textContent =
        state === 'sending' ? 'Sending…' :
        state === 'success' ? 'Sent ✓' :
        'Send message';
    }
    if (status) {
      status.textContent = msg;
      status.classList.toggle('is-ok', state === 'success');
      status.classList.toggle('is-err', state === 'error');
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if (!validate(data)) {
      setState('error', 'Please fix the fields above.');
      return;
    }

    setState('sending', 'Sending your message…');

    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data)
        });
        if (!res.ok) throw new Error('Request failed');
      } else {
        /* No endpoint configured — simulate a successful send.
           Replace with real integration before deploying. */
        await new Promise(r => setTimeout(r, 900));
      }
      setState('success', 'Message sent. I\'ll get back to you soon.');
      form.reset();
      setTimeout(() => setState('idle', ''), 4000);
    } catch (err) {
      setState('error', 'Something went wrong. Try again or email me directly.');
    }
  });

  /* live clearing */
  form.addEventListener('input', (e) => {
    const name = e.target.name;
    if (name) setError(name, '');
  });
})();