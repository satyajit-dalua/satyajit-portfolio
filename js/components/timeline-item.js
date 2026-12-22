import { el } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

const BADGE_CLASS = {
  cyan: 'badge--cyan',
  success: 'badge--success',
  violet: 'badge--violet',
};

const NODE_CLASS = {
  cyan: '',
  success: 'timeline-item__node--success',
  violet: 'timeline-item__node--violet',
};

export function buildTimelineItem(item) {
  const node = el(
    'span',
    {
      className: `timeline-item__node ${NODE_CLASS[item.tone] || ''}`,
      attrs: { 'aria-hidden': 'true' },
    },
    [createIcon('graduation')],
  );

  const top = el('div', { className: 'timeline-item__top' }, [
    el('span', { className: 'timeline-item__period', text: item.period }),
    el('span', {
      className: `badge ${BADGE_CLASS[item.tone] || ''}`,
      text: item.status,
    }),
  ]);

  const list = el(
    'ul',
    {
      className: `bullet-list${item.tone === 'violet' ? ' bullet-list--violet' : ''}`,
    },
    item.highlights.map((text) => el('li', { text })),
  );

  return el('li', { className: 'timeline-item', attrs: { 'data-reveal': true } }, [
    node,
    top,
    el('h3', { className: 'timeline-item__title', text: item.title }),
    el('p', { className: 'timeline-item__sub', text: item.subtitle }),
    list,
  ]);
}
