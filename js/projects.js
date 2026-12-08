/* ============================================================
   projects.js — cards, filtering, case study modal
   Data lives in js/data.js (SITE.projects)
   ============================================================ */
(function () {
  'use strict';

  let PROJECTS = (window.SITE && window.SITE.projects) || [];

  /* ------------------------------------------------------------
     Render cards
  ------------------------------------------------------------ */
  const grid = document.querySelector('[data-projects]');
  if (!grid) return;
  const filtersContainer = document.querySelector('[data-project-filters]');

  const escape = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);

  const initials = (title) => {
    const words = title.trim().split(/\s+/);
    return (words.length === 1 ? words[0].slice(0, 2) : words.slice(0, 2).map(w => w[0]).join('')).toUpperCase();
  };

  let activeProjectId = null;

  window.addEventListener('site-language-change', () => {
    PROJECTS = window.SITE.projects || [];
    render();
    if (activeProjectId) {
      const activeProject = PROJECTS.find((project) => project.id === activeProjectId);
      if (activeProject) openModal(activeProject);
      else closeModal();
    }
  });

  const cardTemplate = (p) => {
    const cover = p.images?.[0];
    return `
    <article class="project-card" data-project-id="${escape(p.id)}" tabindex="0" role="button" aria-label="${escape(window.t('project.open', { title: p.title }))}">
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
        <span class="project-card__cat">${escape(window.t(`category.${p.category}`).toUpperCase())}</span>
        <span class="project-card__year">${escape(p.year)}</span>
      </div>
      <h3 class="project-card__title">${escape(p.title)}</h3>
      <p class="project-card__desc">${escape(p.description)}</p>
      <div class="project-card__tech">
        ${p.technologies.slice(0, 4).map(t => `<span>${escape(t)}</span>`).join('')}
      </div>
      <span class="project-card__cta">
        ${window.t('project.view')}
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </span>
    </article>
  `;
  };

  let activeFilter = 'all';
  const render = (filter = activeFilter) => {
    activeFilter = filter;
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    grid.innerHTML = list.map(cardTemplate).join('');
    filtersContainer?.querySelectorAll('[data-filter]').forEach((btn) => {
      const active = btn.dataset.filter === activeFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  };
  render();

  filtersContainer?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-filter]');
    if (btn) render(btn.dataset.filter);
  });

  const modal = document.querySelector('[data-modal]');
  const modalContent = document.querySelector('[data-modal-content]');

  const imagesBlock = (project) => {
    if (project.images && project.images.length) {
      return `
        <div class="case-study__section">
          <h3>${window.t('case.images')}</h3>
          <div class="case-study__images">
            ${project.images.map((src) => `<img src="${escape(src)}" alt="${escape(project.title)}" loading="lazy" decoding="async">`).join('')}
          </div>
        </div>`;
    }
    return `
      <div class="case-study__section">
        <h3>${window.t('case.images')}</h3>
        <div class="case-study__placeholder">
          ${window.t('case.addImages')}<br/>
          assets/projects/${escape(project.id)}/<br/>
          ${window.t('case.imagesData')}
        </div>
      </div>`;
  };

  const openModal = (project) => {
    activeProjectId = project.id;
    const cs = project.caseStudy || {};
    modalContent.innerHTML = `
      <span class="case-study__kicker">${window.t('case.study')} · ${escape(window.t(`category.${project.category}`).toUpperCase())}</span>
      <h2 class="case-study__title" id="modal-title">${escape(project.title)}</h2>
      <div class="case-study__meta">
        <div><span class="mono">${window.t('case.year')}</span><span>${escape(project.year)}</span></div>
        <div><span class="mono">${window.t('case.status')}</span><span>${escape(project.status)}</span></div>
        <div><span class="mono">${window.t('case.role')}</span><span>${escape(project.role)}</span></div>
      </div>

      <div class="case-study__section">
        <h3>${window.t('case.problem')}</h3>
        <p>${escape(cs.problem)}</p>
      </div>

      <div class="case-study__section">
        <h3>${window.t('case.solution')}</h3>
        <p>${escape(cs.solution)}</p>
      </div>

      ${cs.hardware && cs.hardware.length ? `
        <div class="case-study__section">
          <h3>${window.t('case.hardware')}</h3>
          <ul>${cs.hardware.map(h => `<li>${escape(h)}</li>`).join('')}</ul>
        </div>` : ''}

      ${cs.software && cs.software.length ? `
        <div class="case-study__section">
          <h3>${window.t('case.software')}</h3>
          <ul>${cs.software.map(s => `<li>${escape(s)}</li>`).join('')}</ul>
        </div>` : ''}

      ${cs.challenges && cs.challenges.length ? `
        <div class="case-study__section">
          <h3>${window.t('case.challenges')}</h3>
          <ul>${cs.challenges.map(c => `<li>${escape(c)}</li>`).join('')}</ul>
        </div>` : ''}

      ${cs.learnings && cs.learnings.length ? `
        <div class="case-study__section">
          <h3>${window.t('case.learnings')}</h3>
          <ul>${cs.learnings.map(l => `<li>${escape(l)}</li>`).join('')}</ul>
        </div>` : ''}

      <div class="case-study__section">
        <h3>${window.t('case.result')}</h3>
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
    activeProjectId = null;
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
