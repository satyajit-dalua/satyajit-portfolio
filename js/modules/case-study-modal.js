import { PROFILE, PROJECTS } from '../data/portfolio-data.js';
import { clearNode, el, safeUrl } from '../core/dom.js';
import { createIcon } from '../core/icons.js';
import { createDialogController } from '../core/focus-trap.js';

const TABS = [
  { id: 'overview', label: 'Overview' },
  { id: 'architecture', label: 'Architecture' },
  { id: 'github', label: 'GitHub Repo' },
];

/**
 * Full-screen frosted-glass Lightbox Carousel Modal (Obermann-inspired).
 * Supports prev/next arrows, keyboard Escape/Arrow keys, and tabbed deep-dives.
 */
export function initCaseStudyModal() {
  const overlay = document.getElementById('lightbox-modal');
  const counterEl = document.getElementById('lb-counter');
  const prevBtn = document.getElementById('lb-prev');
  const nextBtn = document.getElementById('lb-next');
  const closeBtn = document.getElementById('lb-close');
  const tabsEl = document.getElementById('lb-tabs');
  const bodyEl = document.getElementById('lb-body');

  if (!overlay || !bodyEl) return { openById: () => {} };

  let currentIdx = 0;
  let activeTab = 'overview';

  const dialog = createDialogController(overlay, '.lightbox-panel', () => {
    if (window.location.hash.startsWith('#project=')) {
      window.history.replaceState(null, '', window.location.pathname);
    }
  });

  function renderTabs() {
    if (!tabsEl) return;
    clearNode(tabsEl);
    TABS.forEach((tab) => {
      tabsEl.appendChild(
        el('button', {
          className: 'lightbox-tab',
          text: tab.label,
          attrs: {
            type: 'button',
            role: 'tab',
            'aria-selected': activeTab === tab.id ? 'true' : 'false',
          },
          dataset: { lbTab: tab.id },
        }),
      );
    });
  }

  function renderProject() {
    const project = PROJECTS[currentIdx];
    if (!project) return;

    if (counterEl) {
      counterEl.textContent = `Project ${String(currentIdx + 1).padStart(2, '0')} / ${String(PROJECTS.length).padStart(2, '0')}`;
    }

    renderTabs();
    clearNode(bodyEl);

    bodyEl.appendChild(
      el('p', {
        className: 'eyebrow',
        text: `${project.category} · ${project.status}`,
      }),
    );
    bodyEl.appendChild(
      el('h2', {
        className: 'lightbox-title',
        text: project.title,
        attrs: { id: 'lb-title', style: 'margin-top:0.35rem;' },
      }),
    );

    if (activeTab === 'overview') {
      bodyEl.appendChild(el('p', { className: 'lightbox-desc', text: project.shortDescription }));
      bodyEl.appendChild(
        el('p', {
          className: 'lightbox-desc',
          text: project.caseStudy.problem,
          attrs: { style: 'margin-top:0.9rem;' },
        }),
      );
      bodyEl.appendChild(
        el('p', {
          className: 'zigzag-copy__stack',
          text: project.techStack.join(' · '),
        }),
      );

      const repoHref = safeUrl(project.repoUrl);
      const liveHref = safeUrl(project.liveUrl);
      if (repoHref || liveHref) {
        const actions = el('div', {
          attrs: { style: 'margin-top:1.35rem;display:flex;gap:0.75rem;flex-wrap:wrap;' },
        });
        if (repoHref) {
          actions.appendChild(
            el('a', {
              className: 'btn-pill',
              text: 'View Code ↗',
              attrs: { href: repoHref, target: '_blank', rel: 'noopener noreferrer' },
            }),
          );
        }
        if (liveHref) {
          actions.appendChild(
            el('a', {
              className: 'btn-pill btn-pill--ghost',
              text: 'Live Demo ↗',
              attrs: { href: liveHref, target: '_blank', rel: 'noopener noreferrer' },
            }),
          );
        }
        bodyEl.appendChild(actions);
      }
      return;
    }

    if (activeTab === 'architecture') {
      bodyEl.appendChild(el('p', { className: 'lightbox-desc', text: project.caseStudy.approach }));
      bodyEl.appendChild(
        el(
          'ul',
          { className: 'lightbox-list' },
          project.caseStudy.architectureSteps.map((step) =>
            el('li', {}, [el('strong', { text: `${step.label}: ` }), step.detail]),
          ),
        ),
      );
      return;
    }

    if (activeTab === 'github') {
      const repoHref = safeUrl(project.repoUrl);
      const liveHref = safeUrl(project.liveUrl);
      const profileHref = safeUrl(PROFILE.githubUrl);

      if (repoHref) {
        bodyEl.appendChild(
          el('p', {
            className: 'lightbox-desc',
            text: `Explore the full source code, documentation, and commit history for ${project.title} on GitHub.`,
          }),
        );
      } else {
        bodyEl.appendChild(
          el('p', {
            className: 'lightbox-desc',
            text: `Direct repository link for ${project.title} will be added here soon. In the meantime, browse my public repositories on GitHub.`,
          }),
        );
      }

      const actions = el('div', {
        attrs: { style: 'margin-top:1.35rem;display:flex;gap:0.75rem;flex-wrap:wrap;align-items:center;' },
      });
      if (repoHref) {
        actions.appendChild(
          el('a', {
            className: 'btn-pill',
            text: 'Open GitHub Repo ↗',
            attrs: { href: repoHref, target: '_blank', rel: 'noopener noreferrer' },
          }),
        );
      } else if (profileHref) {
        actions.appendChild(
          el('a', {
            className: 'btn-pill',
            text: 'Visit GitHub Profile ↗',
            attrs: { href: profileHref, target: '_blank', rel: 'noopener noreferrer' },
          }),
        );
      }
      if (liveHref) {
        actions.appendChild(
          el('a', {
            className: 'btn-pill btn-pill--ghost',
            text: 'Live Demo ↗',
            attrs: { href: liveHref, target: '_blank', rel: 'noopener noreferrer' },
          }),
        );
      }
      bodyEl.appendChild(actions);
    }
  }

  function step(delta) {
    currentIdx = (currentIdx + delta + PROJECTS.length) % PROJECTS.length;
    activeTab = 'overview';
    renderProject();
  }

  function openById(id) {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx === -1) return;
    currentIdx = idx;
    activeTab = 'overview';
    renderProject();
    window.history.replaceState(null, '', `#project=${encodeURIComponent(id)}`);
    dialog.open();
  }

  prevBtn?.addEventListener('click', () => step(-1));
  nextBtn?.addEventListener('click', () => step(1));
  closeBtn?.addEventListener('click', () => dialog.close());
  overlay.querySelector('[data-close-lb]')?.addEventListener('click', () => dialog.close());

  tabsEl?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-lb-tab]');
    if (!btn) return;
    activeTab = btn.dataset.lbTab;
    renderProject();
  });

  // Check initial hash
  const hash = window.location.hash;
  if (hash.startsWith('#project=')) {
    const id = decodeURIComponent(hash.slice('#project='.length));
    window.setTimeout(() => openById(id), 80);
  }

  // Keep icon helper referenced cleanly for future expansion
  void createIcon;

  return { openById };
}
