/* ============================================================
   data.js — tout le contenu du site
   ------------------------------------------------------------
   Modifie UNIQUEMENT ce fichier pour changer les textes,
   projets, liens, photos, etc. Pas besoin de toucher au HTML.

   Images :
     Portrait  → assets/images/headshot.webp
     OG cover  → assets/projects/idrotech/cover.jpg
     Projet    → assets/projects/<id>/01.jpg, 02.jpg, ...
   ============================================================ */

window.SITE = {

  /* ---------- Identité & SEO ---------- */
  meta: {
    title: 'Ehud Edoh — Software Engineer · IoT · Prototyping',
    description: 'Ehud Edoh — Young software engineer based in Togo building practical technology at the intersection of software, IoT, electronics and prototyping.',
    author: 'Ehud Enam Edoh',
    url: 'https://ehudedoh.dev/',
    ogImage: 'assets/projects/idrotech/cover.jpg',
    favicon: 'assets/icons/favicon.svg',
    knowsAbout: ['Software Engineering', 'IoT', 'Embedded Systems', 'Prototyping', 'Robotics']
  },

  person: {
    firstName: 'Ehud',
    lastName: 'Edoh',
    fullName: 'Ehud Enam Edoh',
    initials: 'EH',
    jobTitle: 'Software Engineer',
    location: 'Lomé, Togo',
    country: 'TG',
    coordinates: '6.1319° N, 1.2228° E',
    photo: 'assets/images/headshot.webp',
    photoAlt: 'Portrait of Ehud Enam Edoh'
  },

  /* ONLINE | BUILDING */
  status: 'ONLINE',
  currentlyBuilding: 'AGROBOT V1 — Agricultural robotics prototype',
  easterEgg: 'Keep building.',
  footerNote: 'Built with curiosity.',
  year: 2026,

  /* ---------- Contact ---------- */
  contact: {
    email: 'ehudedoh@gmail.com',
    github: 'https://github.com/ehudedoh',
    githubLabel: 'github.com/ehudedoh',
    linkedin: 'https://www.linkedin.com/in/ehud-edoh-76911b372',
    linkedinLabel: 'linkedin.com/in/ehudedoh',
    formEndpoint: null, /* ex. 'https://formspree.io/f/xxxx' */
    title: 'Have a problem worth building around?',
    label: '10 / CONTACT'
  },

  /* ---------- Hero ---------- */
  hero: {
    kicker: 'PORTFOLIO · 2026',
    title: 'I build technology<br /><span class="hero__typed" data-typing>that moves <em>beyond</em> the screen.</span>',
    subtitle: 'Software Engineering student working at the intersection of software, IoT, electronics and prototyping — turning real-world problems into working systems.',
    primaryCta: 'View projects',
    secondaryCta: 'Get in touch',
    basedIn: 'Based in Togo'
  },

  /* ---------- About ---------- */
  about: {
    label: '01 / WHO I AM',
    title: "I don't just write code.<br />I like watching it become something.",
    paragraphs: [
      "I'm <strong>Ehud Enam Edoh</strong>, a Software Engineering student based in Togo. My work sits between two worlds that most people treat as separate: software that runs on screens, and systems that run in fields, on boards, on rooftops, in places where connectivity, power and budget are real constraints.",
      'I care about solving problems that exist — not problems I invented for a demo. That means I spend as much time understanding a context as I do writing code.'
    ],
    facts: [
      { key: 'Focus', value: 'Software · IoT · Prototyping' },
      { key: 'Currently', value: 'Software Engineering student' },
      { key: 'Building', value: 'IDROTECH · AGROBOT' },
      { key: 'Location', value: 'Lomé, Togo' },
      { key: 'Recognition', value: 'Togo Code Run 2026 — 1st Prize' }
    ]
  },

  /* ---------- Méthode de travail ---------- */
  process: {
    label: '02 / HOW I BUILD',
    title: 'A working method, not a workflow diagram.',
    steps: [
      {
        title: 'Understand',
        desc: "Spend time in the problem before touching a keyboard. Who is affected? What's the real constraint?",
        detail: 'Field notes, conversations, context — not assumptions.'
      },
      {
        title: 'Explore',
        desc: 'Map possible approaches. Compare trade-offs between complexity, cost and feasibility on the ground.',
        detail: 'Sketches, reference systems, sensor options, energy budget.'
      },
      {
        title: 'Prototype',
        desc: 'Build the smallest version that can fail usefully. Get something physical or running fast.',
        detail: 'Breadboard, first script, first API call.'
      },
      {
        title: 'Build',
        desc: 'Turn the prototype into something stable enough to be tested by someone other than me.',
        detail: 'Structure, integration, real inputs.'
      },
      {
        title: 'Test',
        desc: "Test in the environment it's meant for. Most failures only appear there.",
        detail: 'Field conditions, unstable power, unreliable links.'
      },
      {
        title: 'Improve',
        desc: "Rewrite, simplify, remove what isn't essential. Iteration is the actual work.",
        detail: 'Ship, observe, iterate.'
      }
    ]
  },

  /* ---------- Projets ---------- */
  /* Catégories : software | iot | hardware | robotics */
  /* featured: true  → affiché dans la section "Featured project" */
  projects: [
    {
      id: 'idrotech',
      title: 'IDROTECH',
      category: 'iot',
      year: '2026',
      status: 'Prototype · Awarded',
      featured: true,
      description: 'Smart irrigation system combining IoT, solar energy and software to optimise agricultural water management.',
      technologies: ['ESP32', 'Sensors', 'Solar', 'Backend', 'Dashboard'],
      role: 'System design · Embedded + software',
      images: ['assets/projects/idrotech/cover.jpg'],
      badges: ['Togo Code Run 2026 · 1st Prize', 'IoT', 'Embedded', 'Software'],
      dna: { Problem: 90, Software: 80, Hardware: 85, Impact: 70, Learning: 95 },
      architecture: ['Sensor', 'ESP32', 'Backend', 'Database', 'Dashboard'],
      caseStudy: {
        problem: 'Small-scale farmers irrigate on habit rather than soil condition — wasting water and energy where supply is limited.',
        problemDetail: 'Small-scale farmers often irrigate based on habit rather than soil condition — wasting water and energy, especially where supply is limited and irregular.',
        problemList: [
          'Water applied without reading soil moisture.',
          'Manual or timer-based irrigation, disconnected from reality.',
          'Limited access to reliable power for pumping systems.'
        ],
        solution: 'A monitoring and control system that reads soil moisture, decides whether irrigation is needed, and reports status to a dashboard.',
        system: 'A monitoring and control layer that reads soil conditions, decides whether irrigation is needed, and reports back to a dashboard.',
        hardwareIntro: 'The physical layer is intentionally minimal — off-the-shelf parts, chosen for availability and repairability in a local context.',
        hardware: [
          'ESP32 microcontroller as the field controller.',
          'Soil moisture sensor as the primary input.',
          'Solar-assisted power to reduce grid dependency.',
          'Relay-driven pump control.'
        ],
        softwareIntro: 'The software layer collects readings, exposes them through an API, and renders them into something a farmer or technician can read at a glance.',
        software: [
          'Embedded firmware on the ESP32.',
          'Backend service handling ingestion and history.',
          'Database for readings and events.',
          'Web dashboard for status and trends.'
        ],
        challenges: [
          'Unstable readings under variable power',
          'Designing for local component availability',
          'Balancing simplicity and capability'
        ],
        learnings: [
          'Power quality affects sensor behaviour',
          'Feasibility is a design constraint, not an afterthought'
        ],
        result: 'Awarded 1st Prize at Togo Code Run 2026. The prototype demonstrated the full chain: reading soil, deciding, acting, and reporting — with hardware chosen to be buildable locally.',
        resultNote: 'Next steps focus on field testing, sensor calibration, and simplifying the dashboard for non-technical users.'
      }
    },
    {
      id: 'agrobot',
      title: 'AGROBOT',
      category: 'robotics',
      year: '2026',
      status: 'In development',
      featured: false,
      description: 'Low-cost agricultural robotics prototype — 4WD rover, embedded control, designed for local prototyping.',
      technologies: ['4WD chassis', 'Embedded control', 'Electronics', 'Prototyping'],
      role: 'Prototyping · Embedded exploration',
      images: ['assets/projects/agrobot/cover.jpg', 'assets/projects/agrobot/agrobot1.jpg'],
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
      featured: false,
      description: 'Placeholder entry — replace with real project details when available.',
      technologies: ['Web', 'Backend'],
      role: '—',
      images: [],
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
      featured: false,
      description: 'Placeholder entry — replace with a real hardware prototype.',
      technologies: ['3D printing', 'Electronics'],
      role: '—',
      images: [],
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
  ],

  projectFilters: [
    { id: 'all', label: 'All' },
    { id: 'software', label: 'Software' },
    { id: 'iot', label: 'IoT' },
    { id: 'hardware', label: 'Hardware' },
    { id: 'robotics', label: 'Robotics' }
  ],

  projectsSection: {
    label: '04 / PROJECTS',
    title: 'Selected work & experiments.'
  },

  featuredSection: {
    label: '03 / FEATURED PROJECT'
  },

  /* ---------- Build log ---------- */
  buildLog: {
    label: '05 / BUILD LOG',
    title: 'Engineering notebook.',
    lede: "Short entries from things I've built, broken, tested or abandoned.",
    entries: [
      {
        tag: 'ESP32 / IoT',
        title: 'Stabilising sensor readings',
        body: 'Raw soil-moisture readings drifted with supply voltage. Added averaging and calibration; the signal stopped jumping enough to be useful.',
        outcome: '→ Learned: power quality changes what your sensor tells you.'
      },
      {
        tag: '3D PRINTING',
        title: 'Enclosure iterations',
        body: 'First two enclosures cracked at the mounting points. Reinforced geometry and reprinted. Third version survived field handling.',
        outcome: '→ Learned: mechanical design is a loop, not a deliverable.'
      },
      {
        tag: 'BACKEND',
        title: 'Ingestion under bad links',
        body: 'Unstable connectivity dropped readings. Switched to batching with retries instead of live push.',
        outcome: '→ Learned: design for the worst network you\'ll see.'
      },
      {
        tag: 'ROBOTICS',
        title: 'AGROBOT drivetrain',
        body: '4WD chassis handles uneven ground but drains power quickly. Currently tuning motor control and battery strategy.',
        outcome: '→ Status: prototype, in development.'
      },
      {
        tag: 'PROTOTYPING',
        title: "The prototype that didn't ship",
        body: 'A concept built early on had to be dropped — the components were too expensive to be reproducible locally. Killed it and moved on.',
        outcome: '→ Learned: feasibility is a design constraint.'
      }
    ]
  },

  /* ---------- Contraintes ---------- */
  constraints: {
    label: 'REALITY CHECK',
    title: 'Built under real constraints.',
    items: [
      { key: 'Budget', value: 'Limited, so component choice matters more than spec sheets.' },
      { key: 'Hardware availability', value: 'Design around what can actually be sourced and repaired here.' },
      { key: 'Connectivity', value: 'Assumed unstable by default; the system should survive gaps.' },
      { key: 'Time', value: 'Most work is done around studies — focus is a resource.' },
      { key: 'Field reality', value: 'Dust, heat, uneven power. The lab is not the deployment.' }
    ]
  },

  /* ---------- Parcours ---------- */
  journey: {
    label: '06 / JOURNEY',
    title: 'A short timeline of what mattered so far.',
    items: [
      {
        year: '—',
        title: 'Started Software Engineering',
        body: 'Began formal studies, with a growing interest in systems that go beyond the browser.'
      },
      {
        year: '—',
        title: 'First IoT experiments',
        body: 'Breadboards, sensors, microcontrollers — and a lot of unstable readings.'
      },
      {
        year: '2026',
        title: 'IDROTECH · Togo Code Run 2026',
        body: 'Built and presented a smart irrigation system combining IoT, solar energy and software. Awarded 1st Prize.'
      },
      {
        year: '2026',
        title: 'AGROBOT (in development)',
        body: 'Low-cost agricultural robotics prototype — 4WD rover, embedded control, prototyping-focused design.'
      },
      {
        year: 'Now',
        title: 'Building, iterating, learning',
        body: 'Exploring the space between software, embedded systems and real-world deployment.'
      }
    ]
  },

  /* ---------- Récompenses ---------- */
  achievements: {
    label: '07 / SELECTED ACHIEVEMENTS',
    title: 'Recognition so far.',
    items: [
      {
        year: '2026',
        title: 'Togo Code Run — 1st Prize',
        description: 'Awarded for IDROTECH, a smart irrigation system combining IoT, solar energy and software for agricultural water management.'
      }
    ]
  },

  /* ---------- Outils ---------- */
  tech: {
    label: '08 / TOOLS & TECHNOLOGY',
    title: 'What I work with — and where.',
    panelIdle: "Hover or tap a chip to see how I've used it in real projects.",
    exploringNote: "Domains I'm actively learning — not claims of expertise.",
    groups: [
      {
        title: 'SOFTWARE',
        items: [
          { id: 'html', name: 'HTML', desc: 'Structure for dashboards and this site.' },
          { id: 'css', name: 'CSS', desc: 'Layout, theming and interaction without a heavy UI library.' },
          { id: 'javascript', name: 'JavaScript', desc: 'Front-end behaviour, project data and this portfolio.' },
          { id: 'python', name: 'Python', desc: 'Scripts, backends and data handling around IoT systems.' },
          { id: 'django', name: 'Django', desc: 'Server-side apps when I need structure and auth out of the box.' },
          { id: 'flask', name: 'Flask', desc: 'Small APIs and ingestion services for sensor data.' },
          { id: 'react', name: 'React', desc: 'Interactive UIs when a dashboard needs more than static pages.' }
        ]
      },
      {
        title: 'DATA / BACKEND',
        items: [
          { id: 'rest', name: 'REST APIs', desc: 'Ingesting readings and exposing history to dashboards.' },
          { id: 'databases', name: 'Databases', desc: 'Storing sensor events, status and time series.' },
          { id: 'supabase', name: 'Supabase', desc: 'Backend and auth when I want to move fast without a full custom stack.' },
          { id: 'auth', name: 'Authentication', desc: 'Keeping dashboards and APIs behind real access control.' }
        ]
      },
      {
        title: 'EMBEDDED / IOT',
        items: [
          { id: 'esp32', name: 'ESP32', desc: 'Field controller for IDROTECH — sensors, relays, connectivity.' },
          { id: 'sensors', name: 'Sensors', desc: 'Soil moisture and other inputs, including calibration under unstable power.' },
          { id: 'microcontrollers', name: 'Microcontrollers', desc: 'Embedded control for irrigation and rover prototypes.' },
          { id: 'embedded', name: 'Embedded systems', desc: 'Firmware that has to survive power quality and bad links.' }
        ]
      },
      {
        title: 'HARDWARE',
        items: [
          { id: 'electronics', name: 'Electronics', desc: 'Relays, power, motor drivers — wiring that has to work in the field.' },
          { id: '3dprinting', name: '3D printing', desc: 'Enclosures and mounts, iterated until they survive handling.' },
          { id: 'prototyping', name: 'Prototyping', desc: 'Breadboards, first assemblies, killing ideas that cannot be sourced locally.' }
        ]
      },
      {
        title: 'EXPLORING',
        exploring: true,
        items: [
          { id: 'ai', name: 'AI', desc: 'Actively learning — not a claim of expertise.' },
          { id: 'robotics', name: 'Robotics', desc: 'AGROBOT: drivetrain, power budget, mechanical reliability.' },
          { id: 'datascience', name: 'Data Science', desc: 'Making sensor history readable enough to decide something.' }
        ]
      }
    ]
  },

  /* ---------- Beyond code ---------- */
  beyond: {
    label: '09 / BEYOND CODE',
    title: "The parts that don't fit on a résumé line.",
    lede: "Most of what I've learned didn't come from a course. It came from building with other people, under time pressure, with hardware that refused to cooperate.",
    items: [
      {
        title: 'Working in teams',
        body: 'Competitions and group projects taught me that clarity is a technical skill. Explaining a decision well is often worth more than the decision itself.'
      },
      {
        title: 'Building with constraints',
        body: "Limited parts, limited time. The constraint isn't the obstacle — it's part of the design problem to solve."
      },
      {
        title: 'Communicating work',
        body: 'Pitching a technical system to non-technical judges or users forces me to strip away jargon and get to the actual point.'
      },
      {
        title: 'Iterating without ego',
        body: 'Killing something I built is not a failure. Keeping a bad idea alive is.'
      }
    ]
  },

  philosophy: {
    quote: "Technology becomes meaningful when it stops being a demo and starts being useful to someone who doesn't care how it was built.",
    cite: '— Ehud Edoh'
  }
};
