/* ============================================================
   animations.js — scroll reveal, hero interaction, cursor, magnetic
   ============================================================ */
(function () {
  'use strict';

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(hover: none), (pointer: coarse)').matches;

  /* ------------------------------------------------------------
     Hero title typewriter
  ------------------------------------------------------------ */
  const typedTitle = document.querySelector('[data-typing]');
  if (typedTitle && !prefersReduced) {
    const walker = document.createTreeWalker(typedTitle, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) {
      textNodes.push({ node: walker.currentNode, text: walker.currentNode.textContent });
    }

    textNodes.forEach(({ node }) => { node.textContent = ''; });
    let nodeIndex = 0;
    let charIndex = 0;
    const typeNextCharacter = () => {
      const current = textNodes[nodeIndex];
      if (!current) return;

      current.node.textContent = current.text.slice(0, ++charIndex);
      if (charIndex >= current.text.length) {
        nodeIndex++;
        charIndex = 0;
      }
      if (nodeIndex < textNodes.length) setTimeout(typeNextCharacter, 45);
    };
    setTimeout(typeNextCharacter, 350);
  }

  /* ------------------------------------------------------------
     Scroll reveal
  ------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('.reveal, .timeline');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          /* stagger within a batch */
          setTimeout(() => entry.target.classList.add('is-visible'), i * 40);
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------
     Hero pipeline animation (IDEA → CODE → HARDWARE → REAL WORLD)
  ------------------------------------------------------------ */
  const stages = document.querySelectorAll('[data-stage]');
  if (stages.length && !prefersReduced) {
    let idx = 0;
    const step = () => {
      stages.forEach((s, i) => s.classList.toggle('is-on', i === idx));
      idx = (idx + 1) % stages.length;
      setTimeout(step, 1400);
    };
    step();
  } else {
    stages.forEach(s => s.classList.add('is-on'));
  }

  /* ------------------------------------------------------------
     Hero parallax (subtle, on scroll)
  ------------------------------------------------------------ */
  const heroSvg = document.querySelector('[data-hero-svg]');
  if (heroSvg && !prefersReduced) {
    let raf = null;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        heroSvg.style.transform = `translateY(${Math.min(y * 0.15, 120)}px)`;
        raf = null;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------------------------------------------
     Custom cursor (desktop only)
  ------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    const cursor = document.querySelector('[data-cursor]');
    const dot = cursor?.querySelector('.cursor__dot');
    const ring = cursor?.querySelector('.cursor__ring');
    const label = cursor?.querySelector('[data-cursor-label]');

    if (cursor && dot && ring) {
      let mouseX = 0, mouseY = 0;
      let ringX = 0, ringY = 0;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX; mouseY = e.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      }, { passive: true });

      const loop = () => {
        ringX += (mouseX - ringX) * 0.16;
        ringY += (mouseY - ringY) * 0.16;
        ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
        requestAnimationFrame(loop);
      };
      loop();

      /* hover states */
      const setLabel = (txt) => label && (label.textContent = txt);
      const interactiveSelector = 'a, button, [data-magnetic], .project-card';
      document.addEventListener('mouseover', (e) => {
        const target = e.target instanceof Element ? e.target.closest(interactiveSelector) : null;
        const previous = e.relatedTarget instanceof Element
          ? e.relatedTarget.closest(interactiveSelector)
          : null;
        if (!target || target === previous) return;
        const cursorLabel = target.dataset.cursor || (target.classList.contains('project-card') ? 'VIEW' : '');
        ring.setAttribute('data-cursor-label', cursorLabel);
        setLabel(cursorLabel);
      });
      document.addEventListener('mouseout', (e) => {
        const target = e.target instanceof Element ? e.target.closest(interactiveSelector) : null;
        const next = e.relatedTarget instanceof Element
          ? e.relatedTarget.closest(interactiveSelector)
          : null;
        if (!target || target === next) return;
        ring.removeAttribute('data-cursor-label');
        setLabel('');
      });
    }
  }

  /* ------------------------------------------------------------
     Magnetic buttons (desktop, subtle)
  ------------------------------------------------------------ */
  if (!isTouch && !prefersReduced) {
    const initialized = new WeakSet();
    const initialize = (el) => {
      if (initialized.has(el)) return;
      initialized.add(el);
      const strength = 0.25;
      let raf = null;
      let tx = 0, ty = 0, cx = 0, cy = 0;

      const animate = () => {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        el.style.transform = `translate(${cx}px, ${cy}px)`;
        if (Math.abs(tx - cx) > 0.1 || Math.abs(ty - cy) > 0.1) {
          raf = requestAnimationFrame(animate);
        } else {
          raf = null;
        }
      };

      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        tx = (e.clientX - (r.left + r.width / 2)) * strength;
        ty = (e.clientY - (r.top + r.height / 2)) * strength;
        if (!raf) raf = requestAnimationFrame(animate);
      });
      el.addEventListener('mouseleave', () => {
        tx = 0; ty = 0;
        if (!raf) raf = requestAnimationFrame(animate);
      });
    };
    document.addEventListener('mouseover', (e) => {
      const el = e.target instanceof Element ? e.target.closest('[data-magnetic]') : null;
      if (el) initialize(el);
    });
  }
})();