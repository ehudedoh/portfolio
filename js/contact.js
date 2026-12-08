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

  const ENDPOINT = (window.SITE && window.SITE.contact && window.SITE.contact.formEndpoint) || null;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const errors = {};
  let stateMessage = '';

  const setError = (name, messageKey) => {
    errors[name] = messageKey;
    const field = form.querySelector(`[name="${name}"]`)?.closest('.field');
    const err = form.querySelector(`[data-err="${name}"]`);
    if (field) field.classList.toggle('has-error', !!messageKey);
    if (err) err.textContent = messageKey ? window.t(messageKey) : '';
  };

  const validate = (data) => {
    let ok = true;
    if (!data.name || data.name.trim().length < 2) { setError('name', 'contact.invalidName'); ok = false; }
    else setError('name', '');

    if (!EMAIL_RE.test(data.email || '')) { setError('email', 'contact.invalidEmail'); ok = false; }
    else setError('email', '');

    if (!data.message || data.message.trim().length < 10) { setError('message', 'contact.invalidMessage'); ok = false; }
    else setError('message', '');

    return ok;
  };

  const setState = (state, messageKey = '') => {
    stateMessage = messageKey;
    form.dataset.state = state;
    if (submitBtn) submitBtn.disabled = state === 'sending';
    if (submitLabel) {
      submitLabel.textContent =
        state === 'sending' ? window.t('contact.sending') :
        state === 'success' ? window.t('contact.sent') :
        window.t('form.send');
    }
    if (status) {
      status.textContent = messageKey ? window.t(messageKey) : '';
      status.classList.toggle('is-ok', state === 'success');
      status.classList.toggle('is-err', state === 'error');
    }
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    if (!validate(data)) {
      setState('error', 'contact.fixFields');
      return;
    }

    setState('sending', 'contact.sendingMessage');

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
      setState('success', 'contact.success');
      form.reset();
      setTimeout(() => setState('idle', ''), 4000);
    } catch (err) {
      setState('error', 'contact.error');
    }
  });

  /* live clearing */
  form.addEventListener('input', (e) => {
    const name = e.target.name;
    if (name) setError(name, '');
  });

  window.addEventListener('site-language-change', () => {
    Object.entries(errors).forEach(([name, messageKey]) => setError(name, messageKey));
    setState(form.dataset.state || 'idle', stateMessage);
  });
})();