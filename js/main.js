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
      inlineResume.appendChild(
        el('div', { className: 'resume-sheet' }, [
          el('h3', { text: PROFILE.name }),
          el('p', { text: `${PROFILE.role} · ${PROFILE.location}` }),
          el('p', {
            text: `${PROFILE.email} · github.com/satyajit-dalua · linkedin.com/in/satyajit-dalua`,
            attrs: { style: 'margin-top:0.2rem;font-size:0.8rem;color:#4b5563;' },
          }),
          el('h4', { text: 'Education' }),
          el('ul', {}, EDUCATION.filter((e) => e.status !== 'Next Focus').map((e) =>
            el('li', { text: `${e.title} — ${e.subtitle} (${e.period})` }),
          )),
          el('h4', { text: 'Technical Skills' }),
          el('ul', {}, SKILL_GROUPS.map((g) =>
            el('li', { text: `${g.title}: ${g.skills.map((s) => s.name).join(', ')}` }),
          )),
          el('h4', { text: 'Projects' }),
          el('ul', {}, PROJECTS.map((p) =>
            el('li', { text: `${p.title} (${p.category}): ${p.shortDescription}` }),
          )),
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

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  hydrateContent();
  initNavigation();
  const lightbox = initCaseStudyModal();
  initSkills();
  initProjects((id) => lightbox.openById(id));
  initContact();
  initMotion();

  if (document.getElementById('hero-canvas-wrap')) {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(() => initHero3D(), { timeout: 1000 });
    } else {
      window.setTimeout(() => initHero3D(), 120);
    }
  }
});
