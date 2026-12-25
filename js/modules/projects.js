import { PROJECTS } from '../data/portfolio-data.js';
import { clearNode, el } from '../core/dom.js';
import { getState, subscribe } from '../core/state.js';

function buildMinimalVisual(project) {
  const subtitleMap = {
    drishti: 'AI Vision · Voice · ESP32 Stick',
    ctcshop: 'Storefront · Cart · C++ Backend',
    skycast: 'Forecast · JSON · C++ Backend',
    currency: 'Exchange · Swap · C++ Backend',
    'dice-simulator': 'Tkinter GUI · 2-Player Board · Audio',
  };

  return el('div', { className: `project-media-inner pm-bg--${project.id}` }, [
    el('div', { className: 'pm-card' }, [
      el('div', { className: 'pm-card__top' }, [
        el('span', { text: project.category }),
        el('span', { text: project.status }),
      ]),
      el('div', { className: 'pm-card__big', text: project.title }),
      el('div', { className: 'pm-card__sub', text: subtitleMap[project.id] || project.tagline }),
      el('div', { className: 'pm-bars', attrs: { 'aria-hidden': 'true' } }, [
        el('span'),
        el('span'),
        el('span'),
      ]),
    ]),
  ]);
}

export function initProjects(onOpenById) {
  const zigzagMount = document.getElementById('projects-zigzag-mount');
  const gridMount = document.getElementById('projects-concepts-mount');
  if (!zigzagMount || !gridMount) return;

  function render(snapshot) {
    const selectedSkill = snapshot.selectedSkill;
    clearNode(zigzagMount);
    clearNode(gridMount);

    const flagship = PROJECTS.slice(0, 2); // Drishti + CTCShop zig-zag showcase
    const secondary = PROJECTS.slice(2); // SkyCast + Currency Converter 2-col grid

    flagship.forEach((project, idx) => {
      const highlighted = selectedSkill && project.relatedSkills.includes(selectedSkill);
      const dimmed = selectedSkill && !highlighted;
      const cls = ['zigzag-row'];
      if (idx % 2 === 1) cls.push('zigzag-row--reverse');
      if (highlighted) cls.push('is-highlighted');
      if (dimmed) cls.push('is-dimmed');

      zigzagMount.appendChild(
        el('article', { className: cls.join(' '), attrs: { 'data-reveal': true } }, [
          el('div', { className: 'zigzag-media' }, [
            el(
              'button',
              {
                className: 'project-media-btn',
                attrs: { type: 'button', 'aria-label': `Open ${project.title} case study` },
                dataset: { openProject: project.id },
              },
              [buildMinimalVisual(project)],
            ),
          ]),
          el('div', { className: 'zigzag-copy' }, [
            el('p', { className: 'zigzag-copy__cat', text: `${String(idx + 1).padStart(2, '0')} · ${project.category}` }),
            el('h3', { className: 'zigzag-copy__title', text: project.title }),
            el('p', { className: 'zigzag-copy__desc', text: project.shortDescription }),
            el('p', { className: 'zigzag-copy__stack', text: project.techStack.join(' · ') }),
            el('div', { className: 'zigzag-copy__action' }, [
              el('button', {
                className: 'link-underline',
                text: 'Explore case study →',
                attrs: { type: 'button' },
                dataset: { openProject: project.id },
              }),
            ]),
          ]),
        ]),
      );
    });

    secondary.forEach((project, idx) => {
      const highlighted = selectedSkill && project.relatedSkills.includes(selectedSkill);
      const dimmed = selectedSkill && !highlighted;
      const cls = ['concept-card'];
      if (highlighted) cls.push('is-highlighted');
      if (dimmed) cls.push('is-dimmed');

      gridMount.appendChild(
        el('article', { className: cls.join(' '), attrs: { 'data-reveal': true } }, [
          el(
            'button',
            {
              className: 'project-media-btn',
              attrs: { type: 'button', 'aria-label': `Open ${project.title} case study` },
              dataset: { openProject: project.id },
            },
            [buildMinimalVisual(project)],
          ),
          el('div', { className: 'concept-card__meta' }, [
            el('h3', { className: 'concept-card__title', text: `${String(idx + 3).padStart(2, '0')} · ${project.title}` }),
            el('span', { className: 'concept-card__stack', text: project.tableStack || project.category }),
          ]),
        ]),
      );
    });
  }

  const handleOpen = (event) => {
    const btn = event.target.closest('[data-open-project]');
    if (btn) onOpenById(btn.dataset.openProject);
  };

  zigzagMount.addEventListener('click', handleOpen);
  gridMount.addEventListener('click', handleOpen);

  render(getState());
  subscribe(render);
}
