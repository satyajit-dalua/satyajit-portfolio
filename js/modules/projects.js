import { PROJECT_CATEGORIES, PROJECTS } from '../data/portfolio-data.js';
import { clearNode, el, safeUrl } from '../core/dom.js';
import { getState, subscribe } from '../core/state.js';

function buildThumb(project) {
  const subtitleMap = {
    drishti: 'AI Vision · Voice · ESP32',
    ctcshop: 'Storefront · Cart · C++',
    skycast: 'Forecast · JSON · C++',
    currency: 'Exchange · Swap · C++',
    'dice-simulator': 'Tkinter · 2-Player · Audio',
  };

  return el(
    'button',
    {
      className: `showcase-thumb pm-bg--${project.id}`,
      attrs: { type: 'button', 'aria-label': `Open ${project.title} case study` },
      dataset: { openProject: project.id },
    },
    [
      el('span', { className: 'showcase-thumb__title', text: project.title }),
      el('span', { className: 'showcase-thumb__sub', text: subtitleMap[project.id] || project.category }),
    ],
  );
}

export function initProjects(onOpenById) {
  const listMount = document.getElementById('projects-zigzag-mount');
  const filterMount = document.getElementById('projects-filter-bar');
  if (!listMount) return;

  let activeCategory = 'All';

  function renderFilters() {
    if (!filterMount) return;
    clearNode(filterMount);
    PROJECT_CATEGORIES.forEach((cat) => {
      const count = cat === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === cat).length;
      filterMount.appendChild(
        el('button', {
          className: `proj-filter-btn${activeCategory === cat ? ' is-active' : ''}`,
          text: `${cat} (${count})`,
          attrs: {
            type: 'button',
            role: 'tab',
            'aria-selected': activeCategory === cat ? 'true' : 'false',
          },
          dataset: { category: cat },
        }),
      );
    });
  }

  function render(snapshot) {
    const selectedSkill = snapshot.selectedSkill;
    clearNode(listMount);
    renderFilters();

    const visible =
      activeCategory === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === activeCategory);

    visible.forEach((project) => {
      const realIdx = PROJECTS.findIndex((p) => p.id === project.id);
      const highlighted = selectedSkill && project.relatedSkills.includes(selectedSkill);
      const dimmed = selectedSkill && !highlighted;
      const cls = ['showcase-card'];
      if (highlighted) cls.push('is-highlighted');
      if (dimmed) cls.push('is-dimmed');

      const repoHref = safeUrl(project.repoUrl);
      const actions = [
        el('button', {
          className: 'btn-pill',
          text: 'Case Study',
          attrs: { type: 'button' },
          dataset: { openProject: project.id },
        }),
      ];

      if (repoHref) {
        actions.push(
          el('a', {
            className: 'btn-pill btn-pill--ghost',
            text: 'GitHub ↗',
            attrs: { href: repoHref, target: '_blank', rel: 'noopener noreferrer' },
          }),
        );
      }

      listMount.appendChild(
        el('article', { className: cls.join(' '), attrs: { 'data-reveal': true } }, [
          buildThumb(project),
          el('div', { className: 'showcase-body' }, [
            el('p', {
              className: 'showcase-cat',
              text: `${String(realIdx + 1).padStart(2, '0')} · ${project.category} · ${project.status}`,
            }),
            el('h2', { className: 'showcase-title', text: project.title }),
            el('p', { className: 'showcase-desc', text: project.shortDescription }),
            el(
              'ul',
              { className: 'showcase-pills', attrs: { 'aria-label': `${project.title} technologies` } },
              project.techStack.slice(0, 5).map((t) => el('li', { className: 'showcase-pill', text: t })),
            ),
          ]),
          el('div', { className: 'showcase-actions' }, actions),
        ]),
      );
    });
  }

  filterMount?.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    render(getState());
  });

  listMount.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-open-project]');
    if (btn) onOpenById(btn.dataset.openProject);
  });

  render(getState());
  subscribe(render);
}
