import { EDUCATION, PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio-data.js';
import { clearNode, el, safeUrl } from '../core/dom.js';
import { createIcon } from '../core/icons.js';
import { createDialogController } from '../core/focus-trap.js';

export function initResumeModal() {
  const overlay = document.getElementById('resume-modal');
  const toolbar = document.getElementById('resume-toolbar-actions');
  const subtitle = document.getElementById('resume-modal-subtitle');
  const body = document.getElementById('resume-modal-body');

  if (!overlay || !toolbar || !body) return;

  const dialog = createDialogController(overlay, '.resume-modal-panel');

  function renderResumeContent() {
    clearNode(toolbar);
    clearNode(body);

    const pdfHref = safeUrl(PROFILE.resumePdfPath);

    if (pdfHref) {
      if (subtitle) {
        subtitle.textContent = 'Embedded PDF preview — open or download anytime';
      }
      toolbar.appendChild(
        el(
          'a',
          {
            className: 'btn btn--secondary btn--sm',
            attrs: { href: pdfHref, target: '_blank', rel: 'noopener noreferrer' },
          },
          [createIcon('external'), el('span', { text: 'Open' })],
        ),
      );
      toolbar.appendChild(
        el(
          'a',
          {
            className: 'btn btn--primary btn--sm',
            attrs: { href: pdfHref, download: 'Satyajit-Dalua-Resume.pdf' },
          },
          [createIcon('download'), el('span', { text: 'Download' })],
        ),
      );

      // Prominent mobile-friendly fallback bar above iframe
      body.appendChild(
        el('div', { className: 'contact-note', attrs: { style: 'margin-bottom:1rem;' } }, [
          'If your mobile browser does not display embedded PDFs inline, use the ',
          el('strong', { text: 'Open' }),
          ' or ',
          el('strong', { text: 'Download' }),
          ' buttons above.',
        ]),
      );

      body.appendChild(
        el('iframe', {
          className: 'resume-iframe',
          attrs: {
            src: pdfHref,
            title: `${PROFILE.name} Resume PDF`,
          },
        }),
      );
    } else {
      if (subtitle) {
        subtitle.textContent = 'Printable summary — add your PDF path in js/data/portfolio-data.js';
      }

      const printBtn = el(
        'button',
        { className: 'btn btn--primary btn--sm', attrs: { type: 'button' } },
        [createIcon('printer'), el('span', { text: 'Print / PDF' })],
      );
      printBtn.addEventListener('click', () => window.print());
      toolbar.appendChild(printBtn);

      body.appendChild(buildPrintableSheet());
    }

    const closeBtn = el(
      'button',
      {
        className: 'btn--icon btn--icon-sm',
        attrs: { type: 'button', 'aria-label': 'Close resume modal' },
      },
      [createIcon('close')],
    );
    closeBtn.addEventListener('click', () => dialog.close());
    toolbar.appendChild(closeBtn);
  }

  function buildPrintableSheet() {
    const eduItems = EDUCATION.filter((e) => e.status !== 'Next Focus').map((item) =>
      el('div', { className: 'resume-sheet__row' }, [
        el('strong', { text: `${item.title} — ${item.subtitle}` }),
        el('span', { className: 'resume-sheet__muted', text: item.period }),
      ]),
    );

    const skillLines = SKILL_GROUPS.map((group) =>
      el('p', { className: 'resume-sheet__para' }, [
        el('strong', { text: `${group.title}: ` }),
        group.skills.map((s) => s.name).join(', '),
      ]),
    );

    const projectItems = PROJECTS.map((project) =>
      el('div', { attrs: { style: 'margin-bottom:0.65rem;' } }, [
        el('div', { className: 'resume-sheet__row', attrs: { style: 'margin-bottom:0.1rem;' } }, [
          el('strong', { text: project.title }),
          el('span', { className: 'resume-sheet__muted', text: project.techStack.join(' · ') }),
        ]),
        el('p', { className: 'resume-sheet__para', text: project.shortDescription }),
      ]),
    );

    return el('div', { className: 'resume-sheet' }, [
      el('div', { className: 'resume-sheet__head' }, [
        el('h3', { className: 'resume-sheet__name', text: PROFILE.name }),
        el('p', {
          className: 'resume-sheet__role',
          text: `${PROFILE.role}${PROFILE.location ? ` · ${PROFILE.location}` : ''}`,
        }),
        el('p', {
          className: 'resume-sheet__note',
          text: [
            PROFILE.email,
            PROFILE.githubUrl ? 'github.com/satyajit-dalua' : null,
            PROFILE.linkedinUrl ? 'linkedin.com/in/satyajit-dalua' : null,
          ]
            .filter(Boolean)
            .join('  ·  '),
        }),
      ]),
      el('div', { className: 'resume-sheet__block' }, [
        el('h4', { className: 'resume-sheet__heading', text: 'Education' }),
        ...eduItems,
      ]),
      el('div', { className: 'resume-sheet__block' }, [
        el('h4', { className: 'resume-sheet__heading', text: 'Technical Skills' }),
        ...skillLines,
      ]),
      el('div', { className: 'resume-sheet__block' }, [
        el('h4', { className: 'resume-sheet__heading', text: 'Projects' }),
        ...projectItems,
      ]),
    ]);
  }

  // Bind all resume trigger buttons on page
  document.querySelectorAll('[data-open-resume]').forEach((btn) => {
    btn.addEventListener('click', () => {
      renderResumeContent();
      dialog.open();
    });
  });

  overlay
    .querySelector('[data-close-resume]')
    ?.addEventListener('click', () => dialog.close());
}
