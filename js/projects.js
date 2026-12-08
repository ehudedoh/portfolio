/* ============================================================
   projects.js — cards, filtering, case study modal
   Data lives in js/data.js (SITE.projects)
   ============================================================ */
(function () {
  'use strict';

  const PROJECTS = (window.SITE && window.SITE.projects) || [];

  /* ------------------------------------------------------------
     Render cards
  ------------------------------------------------------------ */
  const grid = document.querySelector('[data-projects]');
  if (!grid) return;

  const escape = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);

  const initials = (title) => {
    const words = title.trim().split(/\s+/);
    return (words.length === 1 ? words[0].slice(0, 2) : words.slice(0, 2).map(w => w[0]).join('')).toUpperCase();
  };

  const cardTemplate = (p) => {
    const cover = p.images?.[0];
    return `
    <article class="project-card" data-project-id="${escape(p.id)}" tabindex="0" role="button" aria-label="Open case study: ${escape(p.title)}">
      <div class="project-card__media${cover ? '' : ' project-card--no-image'}">
        ${cover ? `<img
          src="${escape(cover)}"
          alt=""
          class="project-card__img"
          loading="lazy"
          decoding="async"
          onerror="this.closest('.project-card__media').classList.add('project-card--no-image'); this.remove();"
        >` : ''}
        <span class="project-card__fallback" aria-hidden="true">${escape(initials(p.title))}</span>
      </div>
      <div class="project-card__head">
        <span class="project-card__cat">${escape(p.category.toUpperCase())}</span>
        <span class="project-card__year">${escape(p.year)}</span>
      </div>
      <h3 class="project-card__title">${escape(p.title)}</h3>
      <p class="project-card__desc">${escape(p.description)}</p>
      <div class="project-card__tech">
        ${p.technologies.slice(0, 4).map(t => `<span>${escape(t)}</span>`).join('')}
      </div>
      <span class="project-card__cta">
        View case study
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </article>
  `;
  };

  const render = (filter = 'all') => {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    grid.innerHTML = list.map(cardTemplate).join('');
  };
  render();

  const filters = document.querySelectorAll('[data-filter]');
  filters.forEach(btn => {
    btn.addEventListener('click', () => {
      filters.forEach(b => {
        b.classList.remove('is-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('is-active');
      btn.setAttribute('aria-selected', 'true');
      render(btn.dataset.filter);
    });
  });

  const modal = document.querySelector('[data-modal]');
  const modalContent = document.querySelector('[data-modal-content]');

  const imagesBlock = (project) => {
    if (project.images && project.images.length) {
      return `
        <div class="case-study__section">
          <h3>Images</h3>
          <div class="case-study__images">
            ${project.images.map((src) => `<img src="${escape(src)}" alt="${escape(project.title)}" loading="lazy">`).join('')}
          </div>
        </div>`;
    }
    return `
      <div class="case-study__section">
        <h3>Images</h3>
        <div class="case-study__placeholder">
          Ajoute les fichiers dans<br/>
          assets/projects/${escape(project.id)}/01.jpg<br/>
          puis liste-les dans data.js → images
        </div>
      </div>`;
  };

  const openModal = (project) => {
    const cs = project.caseStudy || {};
    modalContent.innerHTML = `
      <span class="case-study__kicker">CASE STUDY · ${escape(project.category.toUpperCase())}</span>
      <h2 class="case-study__title" id="modal-title">${escape(project.title)}</h2>
      <div class="case-study__meta">
        <div><span class="mono">YEAR</span><span>${escape(project.year)}</span></div>
        <div><span class="mono">STATUS</span><span>${escape(project.status)}</span></div>
        <div><span class="mono">ROLE</span><span>${escape(project.role)}</span></div>
      </div>

      <div class="case-study__section">
        <h3>Problem</h3>
        <p>${escape(cs.problem)}</p>
      </div>

      <div class="case-study__section">
        <h3>Solution</h3>
        <p>${escape(cs.solution)}</p>
      </div>

      ${cs.hardware && cs.hardware.length ? `
        <div class="case-study__section">
          <h3>Hardware</h3>
          <ul>${cs.hardware.map(h => `<li>${escape(h)}</li>`).join('')}</ul>
        </div>` : ''}

      ${cs.software && cs.software.length ? `
        <div class="case-study__section">
          <h3>Software</h3>
          <ul>${cs.software.map(s => `<li>${escape(s)}</li>`).join('')}</ul>
        </div>` : ''}

      ${cs.challenges && cs.challenges.length ? `
        <div class="case-study__section">
          <h3>Challenges</h3>
          <ul>${cs.challenges.map(c => `<li>${escape(c)}</li>`).join('')}</ul>
        </div>` : ''}

      ${cs.learnings && cs.learnings.length ? `
        <div class="case-study__section">
          <h3>Learnings</h3>
          <ul>${cs.learnings.map(l => `<li>${escape(l)}</li>`).join('')}</ul>
        </div>` : ''}

      <div class="case-study__section">
        <h3>Result</h3>
        <p>${escape(cs.result)}</p>
      </div>

      ${imagesBlock(project)}
    `;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    modal.querySelector('.modal__close')?.focus();
  };

  const closeModal = () => {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  grid.addEventListener('click', (e) => {
    const card = e.target.closest('.project-card');
    if (!card) return;
    const p = PROJECTS.find(x => x.id === card.dataset.projectId);
    if (p) openModal(p);
  });
  grid.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.project-card');
    if (!card) return;
    e.preventDefault();
    const p = PROJECTS.find(x => x.id === card.dataset.projectId);
    if (p) openModal(p);
  });

  modal?.querySelectorAll('[data-modal-close]').forEach(el =>
    el.addEventListener('click', closeModal)
  );
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });
})();
