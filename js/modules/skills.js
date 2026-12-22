import { PROJECTS, SKILL_GROUPS } from '../data/portfolio-data.js';
import { clearNode, el } from '../core/dom.js';
import { getState, setState, subscribe } from '../core/state.js';

export function initSkills() {
  const mount = document.getElementById('skills-mount');
  const bar = document.getElementById('skill-active-bar');
  if (!mount) return;

  function render(snapshot) {
    const selected = snapshot.selectedSkill;
    clearNode(mount);

    SKILL_GROUPS.forEach((group) => {
      mount.appendChild(
        el('article', { className: 'skill-glass', attrs: { 'data-reveal': true } }, [
          el('h2', { className: 'skill-glass__title', text: group.title }),
          el('p', { className: 'skill-glass__sub', text: group.subtitle }),
          el(
            'div',
            { className: 'skill-pills' },
            group.skills.map((skill) =>
              el('button', {
                className: 'skill-pill',
                text: skill.name,
                attrs: {
                  type: 'button',
                  'aria-pressed': selected === skill.name ? 'true' : 'false',
                },
                dataset: { skillName: skill.name },
              }),
            ),
          ),
        ]),
      );
    });

    if (!bar) return;
    clearNode(bar);
    if (selected) {
      const names = PROJECTS.filter((p) => p.relatedSkills.includes(selected)).map((p) => p.title);
      bar.appendChild(
        el('span', {}, [
          selected,
          names.length ? ` — used in ${names.join(', ')} · ` : ' — core technical skill · ',
          names.length
            ? el('a', {
                className: 'link-underline',
                text: 'Open Matching Projects →',
                attrs: { href: `projects.html?skill=${encodeURIComponent(selected)}` },
              })
            : null,
          names.length ? ' · ' : null,
          el('button', {
            className: 'link-underline',
            text: 'Clear',
            attrs: { type: 'button', id: 'clear-skill-btn' },
          }),
        ]),
      );
    }
  }

  mount.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-skill-name]');
    if (!btn) return;
    const name = btn.dataset.skillName;
    setState({ selectedSkill: getState().selectedSkill === name ? null : name });
  });

  bar?.addEventListener('click', (event) => {
    if (event.target.closest('#clear-skill-btn')) setState({ selectedSkill: null });
  });

  render(getState());
  subscribe(render);
}
