(() => {
  'use strict';

  const html = document.documentElement;
  const header = document.getElementById('site-header');
  const themeToggle = document.getElementById('theme-toggle');
  const motionToggle = document.getElementById('motion-toggle');
  const techBg = document.getElementById('tech-bg');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const toastEl = document.getElementById('toast');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ---- Theme Toggle ----
  const setTheme = (theme) => {
    html.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f6f8fb' : '#080d14');
    }
    try {
      localStorage.setItem('dk-theme', theme);
    } catch (e) {}
  };

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const next = html.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      setTheme(next);
    });
  }

  // ---- Moving Tech Stack Logo Background ----
  const techLogos = [
    {
      name: 'Microsoft Azure',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M13.5 2.5L6 16.5H1.5L9.5 4.2 13.5 2.5Z" fill="#0078D4"/><path d="M14.2 3.2L22.5 20.5H8.2L14.9 17.8L11.6 10.6L14.2 3.2Z" fill="#38BDF8"/></svg>',
    },
    {
      name: 'AWS',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M6.8 11.4c0 .5.1.9.2 1.2.1.3.2.6.4.8l-.9.6c-.3-.3-.5-.7-.6-1.1a2.6 2.6 0 0 1-1.9.9c-.6 0-1.1-.2-1.4-.5-.4-.4-.5-.9-.5-1.5s.2-1.2.6-1.6c.4-.4 1-.6 1.8-.6h1.1v-.3c0-.5-.1-.8-.3-1-.2-.2-.6-.3-1.1-.3-.4 0-.8.1-1.2.3l-.3-.8c.5-.3 1.1-.4 1.7-.4.9 0 1.5.2 1.9.6.3.4.5 1 .5 1.9v1.8Zm-1.2-1h-.8c-.5 0-.8.1-1 .3-.2.2-.3.5-.3.8 0 .4.1.6.3.8.2.2.4.3.7.3.4 0 .8-.2 1.1-.5v-1.7Z" fill="currentColor"/><path d="M9.6 13.5L7.9 7.8h1.2l1.1 4.1 1.1-4.1h1.1l1.1 4.1 1.1-4.1h1.2l-1.7 5.7h-1.2L11.8 9.6l-1.1 3.9H9.6Z" fill="currentColor"/><path d="M19.3 13.7c-.7 0-1.4-.2-1.9-.5l.3-.9c.5.3 1.1.4 1.6.4.5 0 .8-.1 1-.3.2-.2.3-.4.3-.7 0-.2-.1-.4-.2-.5-.2-.1-.5-.3-.9-.4l-.7-.2c-.9-.3-1.3-.8-1.3-1.5 0-.5.2-1 .6-1.3.4-.3.9-.5 1.6-.5.6 0 1.1.1 1.6.4l-.3.8c-.4-.2-.9-.3-1.3-.3s-.7.1-.9.2c-.2.2-.3.4-.3.6 0 .2.1.4.2.5.2.1.5.3 1 .4l.6.2c.9.3 1.3.8 1.3 1.6 0 .6-.2 1-.6 1.4-.4.3-1 .5-1.7.5Z" fill="currentColor"/><path d="M3 17.5c4.6 3.1 11.4 3.4 16.5.6" stroke="#FF9900" stroke-width="1.9" stroke-linecap="round"/><path d="M17.8 16.8l2.5.8-1 2.4" stroke="#FF9900" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    {
      name: 'GCP',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M15.8 9.2l2.1-2.1A7 7 0 0 0 5.6 10.6h2.8a4.2 4.2 0 0 1 7.4-1.4Z" fill="#EA4335"/><path d="M18 7.2l-2.2 2.1A4.2 4.2 0 0 1 17 16h1.2a3.8 3.8 0 0 0-.2-8.8Z" fill="#4285F4"/><path d="M17 16H7.2a4.2 4.2 0 0 1-.1-5.4H4.4a6.4 6.4 0 0 0 2.8 8.2H17a3.2 3.2 0 0 0 0-2.8Z" fill="#34A853"/><path d="M5.6 10.6H4.4A3.8 3.8 0 0 0 7.2 18.8v-2.8a1.8 1.8 0 0 1-1.6-5.4Z" fill="#FBBC05"/></svg>',
    },
    {
      name: 'Terraform',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M8.6 2.5L14.5 5.9V12.6L8.6 9.2V2.5Z" fill="#844FBA"/><path d="M15.3 6.4L21.2 3V9.7L15.3 13.1V6.4Z" fill="#5C4EE5"/><path d="M8.6 10.1L14.5 13.5V20.2L8.6 16.8V10.1Z" fill="#844FBA"/><path d="M2 6.4L7.9 9.8V16.5L2 13.1V6.4Z" fill="#7B42BC"/></svg>',
    },
    {
      name: 'Ansible',
      svg: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="10" fill="#EE0000"/><path d="M12.1 6.3L16.3 16.5H14.5L13 12.7L9.3 14.3L8.2 16.5H6.5L11.2 6.3H12.1ZM12.5 11.4L11.6 8.9L10.1 12.5L12.5 11.4Z" fill="#FFFFFF"/></svg>',
    },
    {
      name: 'Docker',
      svg: '<svg viewBox="0 0 24 24" fill="none"><rect x="5" y="9" width="2.6" height="2.4" rx=".3" fill="#2496ED"/><rect x="8.1" y="9" width="2.6" height="2.4" rx=".3" fill="#2496ED"/><rect x="11.2" y="9" width="2.6" height="2.4" rx=".3" fill="#2496ED"/><rect x="8.1" y="6.1" width="2.6" height="2.4" rx=".3" fill="#2496ED"/><rect x="11.2" y="6.1" width="2.6" height="2.4" rx=".3" fill="#2496ED"/><rect x="11.2" y="3.2" width="2.6" height="2.4" rx=".3" fill="#2496ED"/><path d="M2.5 12.2h15.2c.6-.9 1.6-1.2 2.4-.9.2.8.1 1.6-.4 2.2.8.1 1.4.4 1.8.8-.8.9-1.9 1.1-2.9.9-1.5 2.7-4.5 4.4-8.3 4.4-4.7 0-7.7-2.6-7.8-7.4Z" fill="#2496ED"/></svg>',
    },
    {
      name: 'Kubernetes',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2L19.8 5.8L21.7 14.2L16.3 21H7.7L2.3 14.2L4.2 5.8L12 2Z" fill="#326CE5"/><circle cx="12" cy="12" r="4.2" stroke="#fff" stroke-width="1.5"/><path d="M12 5.4v2.4M17.2 8.2l-1.9 1.5M18.4 13.7l-2.3-.5M15.1 18l-1.1-2.1M8.9 18l1.1-2.1M5.6 13.7l2.3-.5M6.8 8.2l1.9 1.5" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/></svg>',
    },
    {
      name: 'Grafana',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M12.2 3.2c1.4 0 2.7.4 3.8 1.2l1.1-.8.4 1.4c1 .9 1.7 2.1 2 3.5l1.3.4-.9 1.1c.1 1.5-.2 3-.9 4.3l.7 1.2-1.4.1c-.9 1.3-2.2 2.2-3.7 2.7l-.4 1.3-1.2-.8c-1.7.3-3.5 0-5-.9a6.4 6.4 0 0 1-3.1-5.8c.2-2.9 2.4-5.4 5.4-5.9 2.3-.4 4.7.6 6 2.5 1 1.6 1 3.6 0 5.1-.9 1.3-2.5 2-4.1 1.7-1.4-.3-2.4-1.4-2.6-2.8-.1-1 .3-2 1.2-2.6.8-.5 1.9-.5 2.6.2.5.4.6 1.2.3 1.8" stroke="#F46800" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    },
    {
      name: 'Prometheus',
      svg: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#E6522C"/><path d="M12 5.3c.6 1.4 2.1 2.4 2.1 4.1 0 .6-.2 1.2-.6 1.6.1-.8-.3-1.4-.9-1.7.3 1.1-.4 2.1-1.3 2.5 0-.8-.3-1.4-.9-1.8-.3.9-.5 1.6-.2 2.4-.9-.6-1.4-1.6-1.2-2.8.2-1.3 1.3-2.1 1.9-3.2.4-.6.8-1 1.1-1.1Z" fill="#fff"/><rect x="7" y="14.2" width="10" height="1.8" rx=".9" fill="#fff"/><path d="M9 17.5h6a2.6 2.6 0 0 1-6 0Z" fill="#fff"/></svg>',
    },
    {
      name: 'Azure DevOps',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M21 6.2V17.6L16.5 21.3L9.4 18.7V21.2L5.5 16.3L16.5 17.2V6.8L21 6.2ZM16.8 6.5L10.3 2.5V5.1L4.2 6.9L2.5 9.1V15.3L5.4 16.6V9.7L16.8 6.5Z" fill="#0078D7"/></svg>',
    },
    {
      name: 'Jenkins',
      svg: '<svg viewBox="0 0 24 24" fill="none"><circle cx="12" cy="12" r="9.5" fill="#D24939"/><circle cx="12" cy="10" r="4.3" fill="#F0D6B7"/><path d="M9 17.5l3-2.2 3 2.2v1.2H9v-1.2Z" fill="#fff"/><path d="M10.2 14.3l1.8 1.2 1.8-1.2-1.8 2.2-1.8-2.2Z" fill="#1F2937"/><circle cx="10.6" cy="9.6" r=".6" fill="#1F2937"/><circle cx="13.4" cy="9.6" r=".6" fill="#1F2937"/><path d="M10.5 11.8c.8.6 2.2.6 3 0" stroke="#1F2937" stroke-width="1" stroke-linecap="round"/></svg>',
    },
    {
      name: 'Git',
      svg: '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="3.5" width="17" height="17" rx="3" transform="rotate(45 12 12)" fill="#F05032"/><circle cx="12" cy="8" r="1.6" fill="#fff"/><circle cx="12" cy="15.8" r="1.6" fill="#fff"/><circle cx="15.8" cy="11.9" r="1.6" fill="#fff"/><path d="M9.6 5.6L12 8M12 9.6V14.2M13.1 9.1L14.7 10.8" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/></svg>',
    },
    {
      name: 'GitHub',
      svg: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.11.79-.25.79-.55 0-.27-.01-1.17-.02-2.12-3.2.69-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.16 1.18a10.9 10.9 0 0 1 5.76 0c2.19-1.49 3.16-1.18 3.16-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.13 0 1.54-.01 2.78-.01 3.16 0 .31.21.67.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>',
    },
    {
      name: 'Python',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M11.9 3c-2.6 0-2.4 1.1-2.4 1.1v2.5h4.9v.7H7.3S4 6.9 4 11.5s2.9 4.4 2.9 4.4h1.7v-2.2s-.1-2.9 2.8-2.9h4.8s2.7 0 2.7-2.6V5.6S19.3 3 11.9 3Zm-1.8 1.6a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z" fill="#3776AB"/><path d="M12.1 21c2.6 0 2.4-1.1 2.4-1.1v-2.5H9.6v-.7h7.1S20 17.1 20 12.5s-2.9-4.4-2.9-4.4h-1.7v2.2s.1 2.9-2.8 2.9H7.8s-2.7 0-2.7 2.6v2.6S4.7 21 12.1 21Zm1.8-1.6a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z" fill="#FFD43B"/></svg>',
    },
    {
      name: 'Linux',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.8c2.3 0 3.7 2 3.8 4.4.1 1.7.7 2.8 1.6 4.4 1 1.7 1.3 4 .3 5.9-.9 1.7-3.1 2.8-5.7 2.8s-4.8-1.1-5.7-2.8c-1-1.9-.7-4.2.3-5.9.9-1.6 1.5-2.7 1.6-4.4.1-2.4 1.5-4.4 3.8-4.4Z" fill="#1F2937" stroke="currentColor" stroke-width="1"/><ellipse cx="12" cy="14.2" rx="3.4" ry="4.4" fill="#F8FAFC"/><circle cx="10.7" cy="7.5" r=".7" fill="#fff"/><circle cx="13.3" cy="7.5" r=".7" fill="#fff"/><path d="M10.4 9.1c1 .9 2.2.9 3.2 0l-1.6 1.5-1.6-1.5Z" fill="#FCC624"/><ellipse cx="9.2" cy="19.8" rx="2.1" ry="1.1" fill="#FCC624"/><ellipse cx="14.8" cy="19.8" rx="2.1" ry="1.1" fill="#FCC624"/></svg>',
    },
    {
      name: 'SonarQube',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M4.5 19.5A12 12 0 0 1 19.5 11" stroke="#4E9BCD" stroke-width="2" stroke-linecap="round"/><path d="M9.5 19.5A7.5 7.5 0 0 1 18.8 14.5" stroke="#4E9BCD" stroke-width="2" stroke-linecap="round"/><path d="M14.2 19.5A3.2 3.2 0 0 1 18 17.7" stroke="#4E9BCD" stroke-width="2" stroke-linecap="round"/><circle cx="18.2" cy="7.2" r="2.1" fill="#38BDF8"/></svg>',
    },
    {
      name: 'Azure SQL',
      svg: '<svg viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="6" rx="7.5" ry="2.8" fill="#38BDF8"/><path d="M4.5 6v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8V6" stroke="#0EA5E9" stroke-width="1.8"/><path d="M4.5 12v6c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-6" stroke="#0EA5E9" stroke-width="1.8"/></svg>',
    },
    {
      name: 'Key Vault',
      svg: '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.5l8 3.6v6c0 5-3.4 8.6-8 9.9-4.6-1.3-8-4.9-8-9.9v-6l8-3.6Z" fill="#0EA5E9" fill-opacity=".2" stroke="#38BDF8" stroke-width="1.8"/><circle cx="12" cy="10.2" r="2.3" stroke="#FBBF24" stroke-width="1.8"/><path d="M12 12.5v4.3M12 15.2h2.2" stroke="#FBBF24" stroke-width="1.8" stroke-linecap="round"/></svg>',
    },
  ];

  if (techBg) {
    const lanes = document.createElement('div');
    lanes.className = 'tech-lanes';

    const rowCount = 7;
    const durations = [58, 66, 52, 72, 60, 68, 56];
    const itemsPerHalf = 10;

    for (let r = 0; r < rowCount; r += 1) {
      const row = document.createElement('div');
      row.className = `tech-row${r % 2 === 1 ? ' reverse' : ''}`;

      const track = document.createElement('div');
      track.className = 'tech-track';
      track.style.setProperty('--dur', `${durations[r % durations.length]}s`);

      const half = [];
      for (let i = 0; i < itemsPerHalf; i += 1) {
        const logo = techLogos[(r * 5 + i * 7) % techLogos.length];
        half.push(
          `<span class="tech-chip">${logo.svg}<span>${logo.name}</span></span>`
        );
      }
      // Duplicate the sequence once so -50% translates seamlessly
      track.innerHTML = half.join('') + half.join('');
      row.appendChild(track);
      lanes.appendChild(row);
    }

    techBg.appendChild(lanes);
  }

  // ---- Background Motion Toggle ----
  const setBgMotionPaused = (paused) => {
    document.body.classList.toggle('bg-motion-paused', paused);
    if (motionToggle) {
      motionToggle.setAttribute('aria-pressed', String(paused));
      motionToggle.setAttribute(
        'aria-label',
        paused ? 'Play moving logo background' : 'Pause moving logo background'
      );
    }
    try {
      localStorage.setItem('dk-bg-paused', paused ? '1' : '0');
    } catch (e) {}
  };

  try {
    if (localStorage.getItem('dk-bg-paused') === '1') {
      setBgMotionPaused(true);
    }
  } catch (e) {}

  if (motionToggle) {
    motionToggle.addEventListener('click', () => {
      setBgMotionPaused(!document.body.classList.contains('bg-motion-paused'));
    });
  }

  // ---- Sticky Header Shadow ----
  const onScrollHeader = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 12);
  };
  window.addEventListener('scroll', onScrollHeader, { passive: true });
  onScrollHeader();

  // ---- Mobile Menu ----
  const closeMobileMenu = () => {
    if (!mobileMenuBtn || !mobileNav) return;
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
    mobileNav.hidden = true;
  };

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener('click', () => {
      const expanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
      mobileMenuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMobileMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMobileMenu();
    });
  }

  // ---- Print Summary ----
  document.querySelectorAll('#print-btn, [data-print]').forEach((btn) => {
    btn.addEventListener('click', () => {
      closeMobileMenu();
      window.print();
    });
  });

  // ---- Toast Notification ----
  let toastTimer = null;
  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    // Trigger transition on next frame
    requestAnimationFrame(() => toastEl.classList.add('show'));
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      setTimeout(() => {
        if (!toastEl.classList.contains('show')) toastEl.hidden = true;
      }, 220);
    }, 2400);
  };

  // ---- Copy Buttons ----
  const copyText = async (value) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return;
    }
    const helper = document.createElement('textarea');
    helper.value = value;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.focus();
    helper.select();
    document.execCommand('copy');
    document.body.removeChild(helper);
  };

  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.getAttribute('data-copy') || '';
      const label = btn.getAttribute('data-copy-label') || 'Value';
      try {
        await copyText(value);
        showToast(`${label} copied: ${value}`);
      } catch (err) {
        showToast(`Could not copy — ${value}`);
      }
    });
  });

  // ---- Skill Filter Tabs ----
  const filterButtons = document.querySelectorAll('.filter-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.getAttribute('data-filter');
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      skillCards.forEach((card) => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('is-hidden', !match);
        if (match) card.classList.add('is-visible');
      });
    });
  });

  // ---- Interactive 3-Tier Azure Architecture Inspector ----
  const layers = {
    network: {
      tag: 'Layer 01 · Networking & High Availability',
      title: 'Azure VNet, NSGs & Load Balancer',
      metric: 'High Availability',
      desc: 'Isolated frontend, backend, and data layers inside segmented Azure Virtual Networks protected by Network Security Groups and Firewall rules. Azure Load Balancer with health probes routes traffic only to healthy backend instances for resilient production uptime.',
      tags: ['Azure Load Balancer', 'Health Probes', 'Azure VNet', 'NSGs', 'Firewall'],
    },
    compute: {
      tag: 'Layer 02 · Application & Compute Tier',
      title: 'Azure App Services & Virtual Machines',
      metric: 'Scalable 3-Tier',
      desc: 'Hosts the .NET-based e-commerce application with clear separation between frontend and backend tiers across Dev, QA, and Production environments. Right-sized VM instances and App Services balance performance and cost.',
      tags: ['Azure App Services', 'Virtual Machines', '.NET E-Commerce', 'Dev / QA / Prod'],
    },
    data: {
      tag: 'Layer 03 · Data & Storage Tier',
      title: 'Azure SQL Database & Storage Accounts',
      metric: '20–25% Cost Saved',
      desc: 'Dedicated data layer powered by Azure SQL Database and tiered Storage Accounts. Storage tier optimization combined with Azure Backup and Site Recovery safeguards business continuity while reducing cloud spend.',
      tags: ['Azure SQL Database', 'Azure Storage', 'Azure Backup', 'Site Recovery'],
    },
    iac: {
      tag: 'Platform Layer · Infrastructure as Code',
      title: 'Modular Terraform & Remote State Locking',
      metric: '100% Repeatable',
      desc: 'Every Azure resource—App Services, VMs, VNets, SQL Databases, and Storage Accounts—is provisioned via reusable Terraform modules. Remote backend on Azure Storage with state locking enables safe collaboration and prevents configuration drift.',
      tags: ['Terraform Modules', 'Remote Backend', 'State Locking', '60% Less Manual Work'],
    },
    cicd: {
      tag: 'Platform Layer · Delivery Automation',
      title: 'Branch-Based Azure DevOps CI/CD Pipelines',
      metric: '70% Faster Deploys',
      desc: 'Automated pipelines orchestrate both infrastructure provisioning and application deployment with validation, artifact generation, and environment-based approvals—eliminating manual release errors.',
      tags: ['Azure DevOps', 'CI/CD Pipelines', 'Jenkins', 'SonarQube'],
    },
    security: {
      tag: 'Platform Layer · Identity & Secrets',
      title: 'Azure Key Vault, RBAC & Entra ID',
      metric: 'Least-Privilege Access',
      desc: 'Application credentials, certificates, and secrets are centralized in Azure Key Vault across environments. Role-Based Access Control (RBAC) and Microsoft Entra ID group policies enforce secure access boundaries.',
      tags: ['Azure Key Vault', 'RBAC Policies', 'Entra ID', 'Certificates & Secrets'],
    },
    observability: {
      tag: 'Platform Layer · Monitoring & Automation',
      title: 'Azure Monitor, App Insights & Python Scripts',
      metric: '35% Faster Detection',
      desc: 'End-to-end observability across application telemetry, infrastructure metrics, and SLA dashboards using Azure Monitor, Application Insights, and Log Analytics—enhanced with Python automation scripts for log parsing, health checks, and alert handling.',
      tags: ['Azure Monitor', 'Application Insights', 'Log Analytics', 'Python Scripts'],
    },
  };

  const archNodes = document.querySelectorAll('.arch-node[data-layer]');
  const inspectorTag = document.getElementById('inspector-tag');
  const inspectorTitle = document.getElementById('inspector-title');
  const inspectorMetric = document.getElementById('inspector-metric');
  const inspectorDesc = document.getElementById('inspector-desc');
  const inspectorTags = document.getElementById('inspector-tags');

  archNodes.forEach((node) => {
    node.addEventListener('click', () => {
      const key = node.getAttribute('data-layer');
      const data = layers[key];
      if (!data) return;

      archNodes.forEach((n) => n.classList.toggle('is-active', n === node));
      if (inspectorTag) inspectorTag.textContent = data.tag;
      if (inspectorTitle) inspectorTitle.textContent = data.title;
      if (inspectorMetric) inspectorMetric.textContent = data.metric;
      if (inspectorDesc) inspectorDesc.textContent = data.desc;
      if (inspectorTags) {
        inspectorTags.innerHTML = data.tags
          .map((t, i) => `<span class="tag${i === 0 ? ' tag-accent' : ''}">${t}</span>`)
          .join('');
      }
    });
  });

  // ---- Active Nav Highlighting ----
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');
  const sections = Array.from(navLinks)
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.getAttribute('id');
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
          });
        });
      },
      { rootMargin: '-30% 0px -55% 0px', threshold: 0.01 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  // ---- Scroll Reveal + Animated Counters ----
  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    if (!Number.isFinite(target)) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      el.textContent = `${target}${suffix}`;
      return;
    }
    const duration = 900;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };

  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          entry.target.querySelectorAll('[data-count]').forEach((counter) => {
            if (!counter.dataset.counted) {
              counter.dataset.counted = '1';
              animateCounter(counter);
            }
          });
          obs.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  // ---- Contact Form (opens pre-filled mailto draft) ----
  const form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = (form.name.value || '').trim();
      const email = (form.email.value || '').trim();
      const subject = (form.subject.value || '').trim();
      const message = (form.message.value || '').trim();

      if (!name || !email || !subject || !message) {
        showToast('Please fill in all fields first.');
        return;
      }

      const body = `Hi Dineesh,\n\n${message}\n\n— ${name}\nReply-to: ${email}`;
      const mailto = `mailto:kdineesh43@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      showToast('Opening your email draft...');
      form.reset();
    });
  }
})();
