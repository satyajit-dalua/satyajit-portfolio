import { el } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

export function buildSkillCard(group, selectedSkill, projectTitleMap) {
  const iconBox = el(
    'span',
    { className: `icon-box${group.accent === 'violet' ? ' icon-box--violet' : ''}` },
    [createIcon(group.icon)],
  );

  const head = el('div', { className: 'skill-card__head' }, [
    iconBox,
    el('div', {}, [
      el('h3', { className: 'skill-card__title', text: group.title }),
      el('p', { className: 'skill-card__sub', text: group.subtitle }),
    ]),
  ]);

  const pills = el('div', { className: 'skill-pills' },
    group.skills.map((skill) => {
      const isSelected = selectedSkill === skill.name;
      const titles = skill.projectIds
        .map((id) => projectTitleMap.get(id))
        .filter(Boolean);

      return el(
        'button',
        {
          className: 'skill-pill',
          attrs: {
            type: 'button',
            'aria-pressed': isSelected ? 'true' : 'false',
            title: titles.length ? `Used in: ${titles.join(', ')}` : undefined,
          },
          dataset: { skillName: skill.name },
        },
        [
          el('span', { text: skill.name }),
          skill.projectIds.length > 0
            ? el('span', {
                className: 'skill-pill__count',
                text: skill.projectIds.length,
              })
            : null,
        ],
      );
    }),
  );

  return el('article', { className: 'skill-card' }, [head, pills]);
}
