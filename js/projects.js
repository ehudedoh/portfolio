/* ============================================================
   projects.js — project data, filtering, case study modal
   ============================================================ */
(function () {
  'use strict';

  /* ------------------------------------------------------------
     PROJECT DATA
     Add/edit projects here. Categories: software, iot, hardware, robotics
     Replace `image` and case study placeholders as real assets arrive.
  ------------------------------------------------------------ */
  const PROJECTS = [
    {
      id: 'idrotech',
      title: 'IDROTECH',
      category: 'iot',
      year: '2026',
      status: 'Prototype · Awarded',
      description: 'Smart irrigation system combining IoT, solar energy and software to optimise agricultural water management.',
      technologies: ['ESP32', 'Sensors', 'Solar', 'Backend', 'Dashboard'],
      role: 'System design · Embedded + software',
      image: 'assets/projects/idrotech/cover.jpg',
      gallery: [
        'assets/projects/idrotech/1.jpg',
        'assets/projects/idrotech/2.jpg'
      ],
      caseStudy: {
        problem: 'Small-scale farmers irrigate on habit rather than soil condition — wasting water and energy where supply is limited.',
        solution: 'A monitoring and control system that reads soil moisture, decides whether irrigation is needed, and reports status to a dashboard.',
        hardware: ['ESP32 controller', 'Soil moisture sensor', 'Solar-assisted power', 'Relay-driven pump control'],
        software: ['Embedded firmware', 'Backend ingestion API', 'Database for readings', 'Web dashboard'],
        challenges: ['Unstable readings under variable power', 'Designing for local component availability', 'Balancing simplicity and capability'],
        learnings: ['Power quality affects sensor behaviour', 'Feasibility is a design constraint, not an afterthought'],
        result: 'Awarded 1st Prize at Togo Code Run 2026.'
      }
    },
    {
      id: 'agrobot',
      title: 'AGROBOT',
      category: 'robotics',
      year: '2026',
      status: 'In development',
      description: 'Low-cost agricultural robotics prototype — 4WD rover, embedded control, designed for local prototyping.',
      technologies: ['4WD chassis', 'Embedded control', 'Electronics', 'Prototyping'],
      role: 'Prototyping · Embedded exploration',
      image: 'assets/projects/agrobot/cover.jpg',
      gallery: [
        'assets/projects/agrobot/agrobot1.jpg',
        'assets/projects/agrobot/agrobot2.jpg'
      ],
      caseStudy: {
        problem: 'Exploration of affordable agricultural robotics for local contexts, where imported systems are out of reach.',
        solution: 'A prototype rover designed around available components and local assembly, focused on learning and iterating rather than production readiness.',
        hardware: ['4WD chassis', 'Motor drivers', 'Microcontroller', 'Custom enclosure'],
        software: ['Embedded control logic', 'Motor sequencing', 'Experimental'],
        challenges: ['Power consumption', 'Mechanical reliability on uneven ground', 'Component sourcing'],
        learnings: ['Mechanical design is a loop', 'Battery strategy drives the whole design'],
        result: 'Ongoing prototype — not production ready.'
      }
    },
    {
      id: 'chaincacao',
      title: 'ChainCacao',
      category: 'software',
      year: '—',
      status: 'Concept / placeholder',
      description: 'Placeholder entry — replace with real project details when available.',
      technologies: ['Web', 'Backend'],
      role: '—',
      image: 'assets/projects/chaincacao/cover.jpg',
      gallery: [],
      caseStudy: {
        problem: 'Placeholder — replace with the real problem statement.',
        solution: 'Placeholder — replace with the real solution.',
        hardware: [],
        software: ['Placeholder'],
        challenges: [],
        learnings: [],
        result: 'Placeholder.'
      }
    },
    {
      id: 'fablab-prototype',
      title: 'FabLab Prototype',
      category: 'hardware',
      year: '—',
      status: 'Placeholder',
      description: 'Placeholder entry — replace with a real hardware prototype.',
      technologies: ['3D printing', 'Electronics'],
      role: '—',
      image: 'assets/projects/fablab-prototype/cover.jpg',
      gallery: [],
      caseStudy: {
        problem: 'Placeholder.',
        solution: 'Placeholder.',
        hardware: ['Placeholder'],
        software: [],
        challenges: [],
        learnings: [],
        result: 'Placeholder.'
      }
    }
  ];

  /* ------------------------------------------------------------
     Render cards
  ------------------------------------------------------------ */
  const grid = document.querySelector('[data-projects]');
  if (!grid) return;

  const escape = (s) => String(s).replace(/[&<>"']/g, (c) => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[c]);

  const initials = (title) => {
    const words = title.trim().split(/\s+/);
    return (words.length === 1 ? words[0].slice(0, 2) : words.slice(0, 2).map(w => w[0]).join('')).toUpperCase();
  };

  const cardTemplate = (p) => `
    <article class="project-card" data-project-id="${escape(p.id)}" tabindex="0" role="button" aria-label="Open case study: ${escape(p.title)}">
      <div class="project-card__media">
        <img
          src="${escape(p.image)}"
          alt=""
          class="project-card__img"
          loading="lazy"
          decoding="async"
          onerror="this.closest('.project-card').classList.add('project-card--no-image'); this.remove();"
        >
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

  const render = (filter = 'all') => {
    const list = filter === 'all' ? PROJECTS : PROJECTS.filter(p => p.category === filter);
    grid.innerHTML = list.map(cardTemplate).join('');
  };
  render();

  /* ------------------------------------------------------------
     Filtering
  ------------------------------------------------------------ */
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

  /* ------------------------------------------------------------
     Case study modal
  ------------------------------------------------------------ */
  const modal = document.querySelector('[data-modal]');
  const modalContent = document.querySelector('[data-modal-content]');

  const openModal = (project) => {
    const cs = project.caseStudy;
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

      <div class="case-study__section">
        <h3>Images</h3>
        ${project.gallery && project.gallery.length ? `
          <div class="case-study__gallery">
            ${project.gallery.map((src, i) => `
              <img src="${escape(src)}" alt="${escape(project.title)} — image ${i + 1}"
                loading="lazy" decoding="async"
                onerror="this.remove();">
            `).join('')}
          </div>
        ` : `
          <div class="case-study__placeholder">
            No images added yet for this project.<br/>
            Drop files into assets/projects/${escape(project.id)}/ and list them in js/projects.js
          </div>
        `}
      </div>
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