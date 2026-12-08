/* ============================================================
   content.js — remplit le HTML à partir de SITE (js/data.js)
   ============================================================ */
(function () {
  'use strict';

  let SITE = window.SITE;
  if (!SITE) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escape = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[c]);

  const setHtml = (sel, html) => {
    const el = $(sel);
    if (el) el.innerHTML = html;
  };

  const setText = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };

  const setAttr = (sel, name, value) => {
    const el = $(sel);
    if (el && value != null) el.setAttribute(name, value);
  };

  const featured = () => SITE.projects.find((p) => p.featured) || SITE.projects[0];

  const pad = (n) => String(n).padStart(2, '0');

  /* ---------- Head / SEO ---------- */
  const renderHead = () => {
    const m = SITE.meta;
    const p = SITE.person;
    document.title = m.title;
    setAttr('meta[name="description"]', 'content', m.description);
    setAttr('meta[name="author"]', 'content', m.author);
    setAttr('meta[property="og:title"]', 'content', m.title);
    setAttr('meta[property="og:description"]', 'content', m.description);
    setAttr('meta[property="og:url"]', 'content', m.url);
    setAttr('meta[property="og:image"]', 'content', m.ogImage);
    setAttr('meta[name="twitter:title"]', 'content', m.title);
    setAttr('meta[name="twitter:description"]', 'content', m.description);
    setAttr('link[rel="canonical"]', 'href', m.url);
    setAttr('link[rel="icon"]', 'href', m.favicon);

    const ld = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: p.fullName,
      jobTitle: p.jobTitle,
      address: { '@type': 'PostalAddress', addressCountry: p.country },
      knowsAbout: m.knowsAbout
    };
    const script = $('script[type="application/ld+json"]');
    if (script) script.textContent = JSON.stringify(ld, null, 2);
  };

  /* ---------- Nav / menu / footer chrome ---------- */
  const renderChrome = () => {
    const p = SITE.person;
    const c = SITE.contact;
    setHtml('[data-logo]', `<span>${escape(p.initials)}</span><span class="nav__logo-dot">.</span>`);
    setAttr('[data-logo]', 'aria-label', `${p.firstName} ${p.lastName} — Home`);
    setText('[data-status-text]', SITE.status);
    setHtml('[data-menu-foot]', `<span>${escape(p.location)}</span><span>${escape(p.coordinates)}</span>`);
    setText('[data-egg]', SITE.easterEgg);

    setHtml('[data-footer-brand]', `
      <strong>${escape(p.firstName)} ${escape(p.lastName)}</strong>
      <span class="mono">${escape(p.jobTitle)} · IoT · ${window.t('footer.prototyping')}</span>
    `);
    setHtml('[data-footer-links]', `
      <a href="${escape(c.linkedin)}" target="_blank" rel="noopener">LinkedIn</a>
      <a href="${escape(c.github)}" target="_blank" rel="noopener">GitHub</a>
      <a href="mailto:${escape(c.email)}">${window.t('contact.email')}</a>
    `);
    setHtml('[data-footer-meta]', `
      <span class="mono">© ${escape(SITE.year)} ${escape(p.firstName)} ${escape(p.lastName)}</span>
      <span class="mono footer__built">${escape(SITE.footerNote)}</span>
    `);
  };

  /* ---------- Hero ---------- */
  const renderHero = () => {
    const h = SITE.hero;
    setText('[data-hero-kicker]', h.kicker);
    setHtml('[data-hero-title]', h.title);
    setText('[data-hero-sub]', h.subtitle);
    setText('[data-hero-cta-primary]', h.primaryCta);
    setText('[data-hero-cta-secondary]', h.secondaryCta);
    setText('[data-hero-based]', h.basedIn);
    setText('[data-currently-building]', `${window.t('hero.currentlyBuilding')} · ${SITE.currentlyBuilding}`);
  };

  /* ---------- About ---------- */
  const renderAbout = () => {
    const a = SITE.about;
    const p = SITE.person;
    setText('[data-about-label]', a.label);
    setHtml('[data-about-title]', a.title);
    setAttr('[data-about-photo]', 'src', p.photo);
    setAttr('[data-about-photo]', 'alt', p.photoAlt);
    setText('[data-about-caption]', p.fullName);
    setHtml('[data-about-lede]', a.paragraphs.map((para) => `<p>${para}</p>`).join(''));
    setHtml('[data-about-facts]', a.facts.map((f) => `
      <div class="fact">
        <span class="fact__k mono">${escape(f.key)}</span>
        <span class="fact__v">${escape(f.value)}</span>
      </div>
    `).join(''));
  };

  /* ---------- Process ---------- */
  const renderProcess = () => {
    const pr = SITE.process;
    setText('[data-process-label]', pr.label);
    setHtml('[data-process-title]', pr.title);
    setHtml('[data-process]', pr.steps.map((s, i) => `
      <li class="process__step reveal" data-step>
        <span class="process__num mono">${pad(i + 1)}</span>
        <h3 class="process__title">${escape(s.title)}</h3>
        <p class="process__desc">${escape(s.desc)}</p>
        <p class="process__detail">${escape(s.detail)}</p>
      </li>
    `).join(''));
  };

  /* ---------- Featured ---------- */
  const renderFeatured = () => {
    const p = featured();
    if (!p) return;
    const cs = p.caseStudy || {};
    setText('[data-featured-label]', SITE.featuredSection.label);
    setText('[data-featured-title]', p.title);
    setText('[data-featured-lede]', p.description);

    const badges = p.badges || [];
    setHtml('[data-featured-badges]', badges.map((b, i) =>
      `<span class="badge${i === 0 ? ' badge--accent' : ''}">${escape(b)}</span>`
    ).join(''));

    const arch = (p.architecture || []).map((node, i, arr) => {
      const accent = i === arr.length - 1 ? ' arch__node--accent' : '';
      const arrow = i < arr.length - 1 ? '<div class="arch__arrow" aria-hidden="true">↓</div>' : '';
      return `<div class="arch__node${accent}">${escape(node)}</div>${arrow}`;
    }).join('');

    const list = (items) => (items || []).map((x) => `<li>${escape(x)}</li>`).join('');

    setHtml('[data-featured-body]', `
      <article class="case__panel is-active" data-case-panel="problem" role="tabpanel">
        <h3>${window.t('case.problem')}</h3>
        <p>${escape(cs.problemDetail || cs.problem)}</p>
        ${cs.problemList?.length ? `<ul class="case__list">${list(cs.problemList)}</ul>` : ''}
      </article>
      <article class="case__panel" data-case-panel="system" role="tabpanel" hidden>
        <h3>${window.t('case.system')}</h3>
        <p>${escape(cs.system || cs.solution)}</p>
        ${arch ? `<div class="arch" aria-label="${window.t('case.architecture')}">${arch}</div>` : ''}
      </article>
      <article class="case__panel" data-case-panel="hardware" role="tabpanel" hidden>
        <h3>${window.t('case.hardware')}</h3>
        <p>${escape(cs.hardwareIntro || '')}</p>
        ${cs.hardware?.length ? `<ul class="case__list">${list(cs.hardware)}</ul>` : ''}
      </article>
      <article class="case__panel" data-case-panel="software" role="tabpanel" hidden>
        <h3>${window.t('case.software')}</h3>
        <p>${escape(cs.softwareIntro || '')}</p>
        ${cs.software?.length ? `<ul class="case__list">${list(cs.software)}</ul>` : ''}
      </article>
      <article class="case__panel" data-case-panel="result" role="tabpanel" hidden>
        <h3>${window.t('case.result')}</h3>
        <p>${escape(cs.result || '')}</p>
        ${cs.resultNote ? `<p class="case__note">${escape(cs.resultNote)}</p>` : ''}
      </article>
    `);

    if (p.dna) {
      setHtml('[data-featured-dna]', Object.entries(p.dna).map(([k, v]) => `
        <div class="dna__axis"><span>${window.t(`dna.${k.toLowerCase()}`)}</span><span class="dna__bar" style="--v: ${Number(v)}%"></span></div>
      `).join(''));
    }

    const rail = $('[data-case] .case__rail');
    if (rail) rail.setAttribute('aria-label', `${p.title} ${window.t('case.rail')}`);

    const tabs = $$('[data-case-tab]');
    const panels = $$('[data-case-panel]');
    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.caseTab;
        tabs.forEach((t) => {
          t.classList.toggle('is-active', t === tab);
          t.setAttribute('aria-selected', t === tab ? 'true' : 'false');
        });
        panels.forEach((panel) => {
          const on = panel.dataset.casePanel === id;
          panel.classList.toggle('is-active', on);
          panel.hidden = !on;
        });
      });
    });
  };

  /* ---------- Project filters ---------- */
  const renderFilters = () => {
    const filters = SITE.projectFilters || [];
    setHtml('[data-project-filters]', filters.map((f, i) => `
      <button class="filter${i === 0 ? ' is-active' : ''}" data-filter="${escape(f.id)}" role="tab" aria-selected="${i === 0 ? 'true' : 'false'}">${escape(f.label)}</button>
    `).join(''));
    setText('[data-projects-label]', SITE.projectsSection.label);
    setHtml('[data-projects-title]', SITE.projectsSection.title);
  };

  /* ---------- Build log ---------- */
  const renderLog = () => {
    const log = SITE.buildLog;
    setText('[data-log-label]', log.label);
    setHtml('[data-log-title]', log.title);
    setText('[data-log-lede]', log.lede);
    setHtml('[data-log]', log.entries.map((e) => `
      <article class="log__entry reveal">
        <span class="log__tag mono">${escape(e.tag)}</span>
        <h3 class="log__title">${escape(e.title)}</h3>
        <p class="log__body">${escape(e.body)}</p>
        <span class="log__outcome mono">${escape(e.outcome)}</span>
      </article>
    `).join(''));
  };

  /* ---------- Constraints ---------- */
  const renderConstraints = () => {
    const c = SITE.constraints;
    setText('[data-constraints-label]', c.label);
    setHtml('[data-constraints-title]', c.title);
    setHtml('[data-constraints]', c.items.map((item) => `
      <div><span class="mono">${escape(item.key)}</span><p>${escape(item.value)}</p></div>
    `).join(''));
  };

  /* ---------- Journey ---------- */
  const renderJourney = () => {
    const j = SITE.journey;
    setText('[data-journey-label]', j.label);
    setHtml('[data-journey-title]', j.title);
    setHtml('[data-journey]', j.items.map((item) => `
      <li class="timeline__item reveal">
        <span class="timeline__year mono">${escape(item.year)}</span>
        <div class="timeline__body">
          <h3>${escape(item.title)}</h3>
          <p>${escape(item.body)}</p>
        </div>
      </li>
    `).join(''));
  };

  /* ---------- Achievements ---------- */
  const renderAchievements = () => {
    const a = SITE.achievements;
    setText('[data-achievements-label]', a.label);
    setHtml('[data-achievements-title]', a.title);
    setHtml('[data-achievements]', a.items.map((item) => `
      <article class="achievement reveal">
        <span class="achievement__year mono">${escape(item.year)}</span>
        <h3 class="achievement__title">${escape(item.title)}</h3>
        <p class="achievement__desc">${escape(item.description)}</p>
      </article>
    `).join(''));
  };

  /* ---------- Tech ---------- */
  const renderTech = () => {
    const t = SITE.tech;
    setText('[data-tech-label]', t.label);
    setHtml('[data-tech-title]', t.title);
    setText('[data-tech-desc]', t.panelIdle);

    const groupsHtml = t.groups.map((g) => `
      <div class="tech__group${g.exploring ? ' tech__group--exploring' : ''}">
        <h3 class="tech__group-title mono">${escape(g.title)}</h3>
        <div class="tech__chips">
          ${g.items.map((item) => `<button class="chip" data-tech="${escape(item.id)}">${escape(item.name)}</button>`).join('')}
        </div>
        ${g.exploring && t.exploringNote ? `<p class="tech__note">${escape(t.exploringNote)}</p>` : ''}
      </div>
    `).join('');
    setHtml('[data-tech-groups]', groupsHtml);

    const byId = {};
    t.groups.forEach((g) => {
      g.items.forEach((item) => {
        byId[item.id] = { ...item, group: g.title };
      });
    });

    const titleEl = $('[data-tech-title-panel]');
    const catEl = $('[data-tech-cat]');
    const descEl = $('[data-tech-desc]');
    const projEl = $('[data-tech-projects]');

    const show = (id) => {
      const item = byId[id];
      if (!item) return;
      $$('.chip[data-tech]').forEach((c) => c.classList.toggle('is-active', c.dataset.tech === id));
      if (titleEl) titleEl.textContent = item.name;
      if (catEl) catEl.textContent = item.group;
      if (descEl) descEl.textContent = item.desc;
      if (projEl) {
        const related = SITE.projects.filter((p) =>
          (p.technologies || []).some((tech) =>
            tech.toLowerCase().includes(item.name.toLowerCase()) ||
            item.name.toLowerCase().includes(tech.toLowerCase())
          )
        );
        projEl.innerHTML = related.map((p) =>
          `<a href="#projects">${escape(p.title)}</a>`
        ).join('');
      }
    };

    $$('.chip[data-tech]').forEach((chip) => {
      const activate = () => show(chip.dataset.tech);
      chip.addEventListener('mouseenter', activate);
      chip.addEventListener('focus', activate);
      chip.addEventListener('click', activate);
    });
  };

  /* ---------- Beyond / philosophy ---------- */
  const renderBeyond = () => {
    const b = SITE.beyond;
    setText('[data-beyond-label]', b.label);
    setHtml('[data-beyond-title]', b.title);
    setText('[data-beyond-lede]', b.lede);
    setHtml('[data-beyond-cols]', b.items.map((item) => `
      <div class="reveal">
        <h3>${escape(item.title)}</h3>
        <p>${escape(item.body)}</p>
      </div>
    `).join(''));

    setHtml('[data-philosophy]', `
      <p>${escape(SITE.philosophy.quote)}</p>
      <cite class="mono">${escape(SITE.philosophy.cite)}</cite>
    `);
  };

  /* ---------- Contact ---------- */
  const renderContact = () => {
    const c = SITE.contact;
    setText('[data-contact-label]', c.label);
    setHtml('[data-contact-title]', c.title);
    setHtml('[data-contact-channels]', `
      <a class="contact__link" href="mailto:${escape(c.email)}" data-magnetic>
        <span class="mono">${window.t('contact.email')}</span><span>${escape(c.email)}</span>
      </a>
      <a class="contact__link" href="${escape(c.github)}" target="_blank" rel="noopener" data-magnetic>
        <span class="mono">GitHub</span><span>${escape(c.githubLabel)}</span>
      </a>
      <a class="contact__link" href="${escape(c.linkedin)}" target="_blank" rel="noopener" data-magnetic>
        <span class="mono">LinkedIn</span><span>${escape(c.linkedinLabel)}</span>
      </a>
    `);
  };

  const render = () => {
    SITE = window.SITE;
    renderHead();
    renderChrome();
    renderHero();
    renderAbout();
    renderProcess();
    renderFeatured();
    renderFilters();
    renderLog();
    renderConstraints();
    renderJourney();
    renderAchievements();
    renderTech();
    renderBeyond();
    renderContact();
  };

  render();
  window.addEventListener('site-language-change', () => {
    render();
    document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
  });
})();
