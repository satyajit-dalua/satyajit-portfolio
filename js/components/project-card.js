import { el } from '../core/dom.js';

/**
 * Renders a razor-sharp Dieter Rams / Industrial PROJECT INDEX row:
 * NO. | PROJECT | DESCRIPTION | STACK | [OPEN]
 */
export function buildProjectCard(
  project,
  { index = 0, highlighted = false, dimmed = false } = {},
) {
  const classes = ['index-row'];
  if (highlighted) classes.push('is-highlighted');
  if (dimmed) classes.push('is-dimmed');

  const row = el('article', {
    className: classes.join(' '),
    dataset: { openProject: project.id, projectId: project.id },
  });

  const num = String(index + 1).padStart(2, '0');
  const shortStack = project.tableStack || project.techStack.slice(0, 2).join(' / ');

  row.appendChild(el('span', { className: 'index-row__num', text: num }));

  row.appendChild(
    el('h3', { className: 'index-row__title' }, [
      el('button', {
        className: 'index-row__title-btn',
        text: project.title,
        attrs: { type: 'button', 'aria-label': `Open case study for ${project.title}` },
        dataset: { openProject: project.id },
      }),
    ]),
  );

  row.appendChild(
    el('p', {
      className: 'index-row__desc',
      text: project.tagline,
    }),
  );

  row.appendChild(
    el('span', {
      className: 'index-row__stack',
      text: shortStack,
    }),
  );

  row.appendChild(
    el('button', {
      className: 'index-row__action',
      text: '[OPEN]',
      attrs: { type: 'button', 'aria-label': `Open ${project.title} details` },
      dataset: { openProject: project.id },
    }),
  );

  return row;
}

export function buildIndexTableHeader() {
  return el('div', { className: 'index-table-head', attrs: { 'aria-hidden': 'true' } }, [
    el('span', { text: 'NO.' }),
    el('span', { text: 'PROJECT' }),
    el('span', { text: 'DESCRIPTION' }),
    el('span', { text: 'STACK' }),
    el('span', { text: 'ACTION' }),
  ]);
}
