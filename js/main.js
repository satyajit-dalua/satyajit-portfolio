import { EDUCATION, HIGHLIGHTS, PROFILE, PROJECTS, SKILL_GROUPS } from './data/portfolio-data.js';
import { clearNode, el, safeUrl } from './core/dom.js';
import { setState } from './core/state.js';
import { initNavigation } from './modules/navigation.js';
import { initSkills } from './modules/skills.js';
import { initProjects } from './modules/projects.js';
import { initCaseStudyModal } from './modules/case-study-modal.js';
import { initMotion } from './modules/motion.js';
import { initHero3D } from './modules/hero-3d.js';
import { initTheme } from './modules/theme.js';
import { initCommandPalette } from './modules/command-palette.js';
import { initConstellationBg } from './modules/constellation-bg.js';

function hydrateContent() {
  const aboutMount = document.getElementById('about-prose-mount');
  if (aboutMount) {
    PROFILE.aboutParagraphs.forEach((p) => aboutMount.appendChild(el('p', { text: p })));
  }

  const highlightsMount = document.getElementById('about-highlights-mount');
  if (highlightsMount) {
    HIGHLIGHTS.forEach((h) => {
      highlightsMount.appendChild(
        el('div', { className: 'highlight-item' }, [
          el('dt', { className: 'highlight-item__val', text: h.value }),
          el('dd', { className: 'highlight-item__label', text: h.label }),
        ]),
      );
    });
  }

  const eduMount = document.getElementById('education-mount');
  if (eduMount) {
    EDUCATION.filter((e) => e.status !== 'Next Focus').forEach((item) => {
      eduMount.appendChild(
        el('article', { className: 'edu-row', attrs: { 'data-reveal': true } }, [
          el('p', { className: 'edu-row__period', text: item.period }),
          el('div', {}, [
            el('h2', { className: 'edu-row__title', text: item.title }),
            el('p', { className: 'edu-row__sub', text: item.subtitle }),
            el('p', { className: 'edu-row__detail', text: item.highlights[0] }),
          ]),
        ]),
      );
    });
  }

  const inlineResume = document.getElementById('resume-inline-mount');
  if (inlineResume) {
    const pdfUrl = safeUrl(PROFILE.resumePdfPath);
    const downloadBtn = document.getElementById('resume-download-link');
    if (downloadBtn && pdfUrl) {
      downloadBtn.setAttribute('href', pdfUrl);
      downloadBtn.setAttribute('download', 'Satyajit-Dalua-Resume.pdf');
      downloadBtn.classList.remove('hidden');
    }

    clearNode(inlineResume);
    if (pdfUrl) {
      inlineResume.appendChild(
        el('iframe', {
          attrs: {
            src: pdfUrl,
            title: `${PROFILE.name} Resume PDF`,
            style: 'width:100%;height:78dvh;border:1px solid var(--border-subtle);border-radius:12px;background:#fff;',
          },
        }),
      );
    } else {
      const cvProjects = [
        {
          title: 'Drishti — Unified App + IoT Assistive System',
          status: 'In Progress',
          stack: 'Flutter, Dart, ESP32, C/C++, Python, Object Detection, Voice Accessibility',
          bullets: [
            'Engineered an integrated assistive system for visually impaired users pairing the Drishti mobile app with an ESP32 Smart Navigation Stick for real-time obstacle sensing.',
            'Developed the embedded C/C++ sensing loop with a 3-sample median ultrasonic filter on the ESP32 to suppress noisy distance spikes and prevent false alerts.',
            'Integrated mobile camera AI object detection with confidence filtering to identify everyday objects and guide users beyond ground-level cane contact.',
            'Designed cooldown-based label tracking in the voice accessibility layer so spoken alerts stay concise and non-repetitive.',
          ],
        },
        {
          title: 'CTCShop — Online Shopping Cart System',
          status: '',
          stack: 'HTML, CSS, JavaScript, C++',
          bullets: [
            'Built a responsive storefront backed by C++ logic managing catalog items, cart quantities, and checkout summaries.',
            'Enforced backend price recalculation and integer-bound validation in C++ to prevent out-of-sync totals and invalid or zero quantity submissions.',
          ],
        },
        {
          title: 'SkyCast — Weather Forecasting System',
          status: '',
          stack: 'HTML, CSS, JavaScript, C++, Weather API',
          bullets: [
            'Architected a lightweight weather forecasting web app with a C++ backend handling input sanitization, request validation, and structured JSON responses.',
            'Normalized raw weather data into temperature, humidity, and condition fields with reserved CSS heights and explicit loading and error states.',
          ],
        },
        {
          title: 'Currency Converter — Web Utility Application',
          status: '',
          stack: 'HTML, CSS, JavaScript, C++',
          bullets: [
            'Created a currency converter supporting one-tap pair swaps, base-currency normalization, and locale-aware rounding (such as 0 decimals for JPY and 2 for USD/INR).',
            'Validated finite non-negative inputs across both JavaScript and C++ layers to eliminate calculation errors.',
          ],
        },
      ];

      const cvEducation = [
        { title: 'Bachelor of Computer Applications (BCA) — 3rd Semester (Pursuing)', school: 'Creative Techno College', year: '2025 – 2029' },
        { title: 'Higher Secondary (12th), Science', school: 'Sri Chandrasekhar Higher Secondary School, Bantala', year: '2024' },
        { title: 'Secondary School (10th)', school: 'PTC Nodal High School, Anugola', year: '2022' },
      ];

      const cvSkills = [
        { label: 'Programming Languages', value: 'Python, C, C++, Dart' },
        { label: 'App & IoT Development', value: 'Flutter, ESP32, Object Detection, Voice Accessibility' },
        { label: 'Web Technologies', value: 'HTML, CSS, JavaScript, PHP' },
        { label: 'Tools', value: 'Git, GitHub, VS Code, Android Studio' },
      ];

      inlineResume.appendChild(
        el('article', { className: 'resume-sheet cv-doc' }, [
          el('header', { className: 'cv-header' }, [
            el('h2', { className: 'cv-name', text: PROFILE.name.toUpperCase() }),
            el('p', { className: 'cv-roles', text: 'Software Developer  |  Python Developer  |  Flutter Developer' }),
            el('p', { className: 'cv-contact' }, [
              PROFILE.location,
              '  |  ',
              el('a', { text: PROFILE.email, attrs: { href: `mailto:${PROFILE.email}` } }),
            ]),
            el('p', { className: 'cv-contact cv-contact--links' }, [
              el('a', { text: 'github.com/satyajit-dalua', attrs: { href: PROFILE.githubUrl, target: '_blank', rel: 'noopener noreferrer' } }),
              '  |  ',
              el('a', { text: 'linkedin.com/in/satyajit-dalua', attrs: { href: PROFILE.linkedinUrl, target: '_blank', rel: 'noopener noreferrer' } }),
              '  |  ',
              el('a', { text: 'satyajit-portfolio-ten.vercel.app', attrs: { href: 'https://satyajit-portfolio-ten.vercel.app/', target: '_blank', rel: 'noopener noreferrer' } }),
            ]),
          ]),

          el('div', { className: 'cv-accent-rule', attrs: { 'aria-hidden': 'true' } }),

          el('section', { className: 'cv-section' }, [
            el('h3', { className: 'cv-heading', text: 'PROFESSIONAL SUMMARY' }),
            el('p', {
              className: 'cv-summary',
              text: 'BCA 3rd-semester student at Creative Techno College focused on Python, Flutter, and Web + C++ software development. Creator of Drishti, a unified App + IoT assistive system. Seeking a Software Developer, Python, or Flutter internship.',
            }),
          ]),

          el('section', { className: 'cv-section' }, [
            el('h3', { className: 'cv-heading', text: 'SKILLS' }),
            el('div', { className: 'cv-skills' }, cvSkills.map((s) =>
              el('p', { className: 'cv-skill-row' }, [
                el('strong', { text: `${s.label}: ` }),
                s.value,
              ]),
            )),
          ]),

          el('section', { className: 'cv-section' }, [
            el('h3', { className: 'cv-heading', text: 'PROJECTS' }),
            el('div', { className: 'cv-projects' }, cvProjects.map((p) =>
              el('div', { className: 'cv-entry' }, [
                el('div', { className: 'cv-entry__top' }, [
                  el('strong', { className: 'cv-entry__title', text: p.title }),
                  p.status ? el('span', { className: 'cv-entry__meta', text: p.status }) : null,
                ].filter(Boolean)),
                el('p', { className: 'cv-entry__stack', text: p.stack }),
                el('ul', { className: 'cv-bullets' }, p.bullets.map((b) => el('li', { text: b }))),
              ]),
            )),
          ]),

          el('section', { className: 'cv-section' }, [
            el('h3', { className: 'cv-heading', text: 'EDUCATION' }),
            el('div', { className: 'cv-education' }, cvEducation.map((ed) =>
              el('div', { className: 'cv-edu-row' }, [
                el('div', { className: 'cv-entry__top' }, [
                  el('strong', { className: 'cv-entry__title', text: ed.title }),
                  el('span', { className: 'cv-entry__year', text: ed.year }),
                ]),
                el('p', { className: 'cv-edu-school', text: ed.school }),
              ]),
            )),
          ]),
        ]),
      );
    }

    document.getElementById('resume-print-btn')?.addEventListener('click', () => window.print());
  }

  const skillFilterNote = document.getElementById('projects-skill-note');
  if (skillFilterNote) {
    const params = new URLSearchParams(window.location.search);
    const activeSkill = params.get('skill');
    if (activeSkill) {
      setState({ selectedSkill: activeSkill });
      skillFilterNote.appendChild(
        el('span', {}, [
          `Highlighting projects using ${activeSkill} · `,
          el('a', { className: 'link-underline', text: 'Show all', attrs: { href: 'projects.html' } }),
        ]),
      );
    }
  }

  const yearEl = document.getElementById('footer-year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
}

function initContact() {
  const copyBtn = document.getElementById('copy-email-btn');
  const form = document.getElementById('contact-form');
  const statusEl = document.getElementById('contact-status');
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  copyBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      const t = document.createElement('textarea');
      t.value = PROFILE.email;
      t.style.position = 'fixed';
      t.style.left = '-9999px';
      document.body.appendChild(t);
      t.select();
      document.execCommand('copy');
      document.body.removeChild(t);
    }
    copyBtn.textContent = 'Email copied';
    window.setTimeout(() => {
      copyBtn.textContent = PROFILE.email;
    }, 2000);
  });

  const clearStatus = () => {
    if (statusEl && statusEl.classList.contains('form-status--err')) {
      statusEl.className = 'form-status';
      statusEl.textContent = '';
    }
  };

  form?.elements.name?.addEventListener('input', clearStatus);
  form?.elements.email?.addEventListener('input', clearStatus);
  form?.elements.message?.addEventListener('input', clearStatus);

  form?.addEventListener('submit', async (event) => {
    event.preventDefault();
    const nameField = form.elements.name;
    const emailField = form.elements.email;
    const messageField = form.elements.message;
    const name = nameField.value.trim();
    const email = emailField.value.trim();
    const message = messageField.value.trim();
    const trap = form.elements.website.value.trim();
    if (trap) return form.reset();

    if (name.length < 2) {
      if (statusEl) {
        statusEl.className = 'form-status form-status--err';
        statusEl.textContent = 'Please enter your name (at least 2 characters).';
      }
      nameField.focus();
      return;
    }

    if (!emailRe.test(email)) {
      if (statusEl) {
        statusEl.className = 'form-status form-status--err';
        statusEl.textContent = 'Please enter a valid email address.';
      }
      emailField.focus();
      return;
    }

    if (message.length < 3) {
      if (statusEl) {
        statusEl.className = 'form-status form-status--err';
        statusEl.textContent = 'Please enter a message (at least 3 characters).';
      }
      messageField.focus();
      return;
    }

    const emailjsCfg = PROFILE.emailjs;
    const hasEmailJS = Boolean(emailjsCfg?.serviceId && emailjsCfg?.templateId && emailjsCfg?.publicKey);
    const endpoint = hasEmailJS ? 'https://api.emailjs.com/api/v1.0/email/send' : safeUrl(PROFILE.contactFormEndpoint);
    if (!endpoint) {
      if (statusEl) {
        statusEl.className = 'form-status form-status--ok';
        statusEl.textContent = `Message validated! To deliver messages to your inbox, add your EmailJS keys or FormSubmit URL in js/data/portfolio-data.js — or email ${PROFILE.email} directly.`;
      }
      form.reset();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn?.textContent || 'SEND MESSAGE';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'SENDING...';
    }
    if (statusEl) {
      statusEl.className = 'form-status';
      statusEl.textContent = 'Sending your message...';
    }

    try {
      const payload = hasEmailJS
        ? {
            service_id: emailjsCfg.serviceId,
            template_id: emailjsCfg.templateId,
            user_id: emailjsCfg.publicKey,
            template_params: {
              from_name: name,
              from_email: email,
              reply_to: email,
              message,
              sent_at: new Date().toLocaleString(),
            },
          }
        : {
            'Sender Name': name,
            'Email Address': email,
            Message: message,
            _replyto: email,
            _subject: `Portfolio Contact from ${name}`,
            _template: 'box',
            _captcha: 'false',
          };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(payload),
      });
      const text = await res.text();
      let data = null;
      try {
        data = text ? JSON.parse(text) : null;
      } catch {
        data = null;
      }
      const isFormSubmitFail = data && (data.success === false || data.success === 'false');
      if (!res.ok || isFormSubmitFail) {
        throw new Error(data?.message || (text && !res.ok ? text : 'Failed'));
      }
      if (statusEl) {
        statusEl.className = 'form-status form-status--ok';
        statusEl.textContent = 'Message sent successfully! Check your inbox.';
      }
      form.reset();
    } catch (err) {
      if (statusEl) {
        statusEl.className = 'form-status form-status--err';
        const detail = err instanceof Error && err.message && err.message !== 'Failed'
          ? err.message
          : 'Unable to send right now. Please email me directly above.';
        statusEl.textContent = detail;
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = originalLabel;
      }
    }
  });
}

function initGlobalDotParallax() {
  let bg = document.querySelector('.global-dot-bg');
  if (!bg) {
    bg = document.createElement('div');
    bg.className = 'global-dot-bg no-print';
    bg.setAttribute('aria-hidden', 'true');
    document.body.prepend(bg);
  }

  let tx = 0;
  let ty = 0;
  let cx = 0;
  let cy = 0;
  let sx = 68;
  let sy = 42;
  let rafId = null;

  const animate = () => {
    cx += (tx - cx) * 0.12;
    cy += (ty - cy) * 0.12;
    bg.style.setProperty('--dot-x', `${cx.toFixed(1)}px`);
    bg.style.setProperty('--dot-y', `${cy.toFixed(1)}px`);
    bg.style.setProperty('--spot-x', `${sx.toFixed(1)}%`);
    bg.style.setProperty('--spot-y', `${sy.toFixed(1)}%`);
    if (Math.abs(tx - cx) > 0.08 || Math.abs(ty - cy) > 0.08) {
      rafId = window.requestAnimationFrame(animate);
    } else {
      rafId = null;
    }
  };

  window.addEventListener('pointermove', (e) => {
    const nx = e.clientX / Math.max(1, window.innerWidth);
    const ny = e.clientY / Math.max(1, window.innerHeight);
    tx = (nx - 0.5) * -52;
    ty = (ny - 0.5) * -52;
    sx = nx * 100;
    sy = ny * 100;
    if (rafId === null) rafId = window.requestAnimationFrame(animate);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    tx = 0;
    ty = 0;
    sx = 68;
    sy = 42;
    if (rafId === null) rafId = window.requestAnimationFrame(animate);
  });
}

function initScrollProgress() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress no-print';
  bar.setAttribute('aria-hidden', 'true');
  document.body.appendChild(bar);

  let ticking = false;
  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    bar.style.transform = `scaleX(${progress.toFixed(4)})`;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update, { passive: true });
  update();
}

function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn-pill');
  buttons.forEach((btn) => {
    btn.addEventListener('pointermove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });
    btn.addEventListener('pointerleave', () => {
      btn.style.transform = '';
    });
  });
}

function initCardTilt() {
  const bindTilt = (elNode) => {
    if (elNode.dataset.tiltBound === '1') return;
    elNode.dataset.tiltBound = '1';
    elNode.addEventListener('pointermove', (e) => {
      const rect = elNode.getBoundingClientRect();
      const px = (e.clientX - rect.left) / Math.max(1, rect.width);
      const py = (e.clientY - rect.top) / Math.max(1, rect.height);
      const ry = (px - 0.5) * 6.5;
      const rx = (0.5 - py) * 6.5;
      elNode.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      elNode.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      elNode.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translate3d(0, -2px, 0)`;
      elNode.classList.add('is-tilting');
    }, { passive: true });
    elNode.addEventListener('pointerleave', () => {
      elNode.style.transform = '';
      elNode.classList.remove('is-tilting');
    });
  };

  const scan = () => {
    document.querySelectorAll('.project-media-btn, .showcase-thumb, .skill-glass').forEach(bindTilt);
  };
  scan();

  if ('MutationObserver' in window) {
    const obs = new MutationObserver(scan);
    obs.observe(document.body, { childList: true, subtree: true });
  }
}

function initHeroRoleCycle() {
  const eyebrow = document.querySelector('#home .eyebrow');
  if (!eyebrow) return;
  const roles = [
    'Software Developer',
    'Python Builder',
    'Flutter Developer',
    'ESP32 IoT Creator',
  ];
  let idx = 0;
  eyebrow.classList.add('eyebrow-cycle');

  window.setInterval(() => {
    eyebrow.classList.add('is-switching');
    window.setTimeout(() => {
      idx = (idx + 1) % roles.length;
      eyebrow.textContent = roles[idx];
      eyebrow.classList.remove('is-switching');
    }, 280);
  }, 3000);
}

document.addEventListener('DOMContentLoaded', () => {
  const theme = initTheme();
  hydrateContent();
  initNavigation();
  const lightbox = initCaseStudyModal();
  initSkills();
  initProjects((id) => lightbox.openById(id));
  initContact();
  initMotion();
  initConstellationBg();
  initScrollProgress();
  initMagneticButtons();
  initCardTilt();
  initHeroRoleCycle();
  initCommandPalette((project) => lightbox.openById(project.id), theme.toggleTheme);

  if (document.getElementById('hero-canvas-wrap')) {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => initHero3D(), { timeout: 1000 });
    } else {
      window.setTimeout(() => initHero3D(), 120);
    }
  }
});
