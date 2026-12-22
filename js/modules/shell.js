import { el } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

const NAV_ITEMS = [
  { id: 'about', label: 'About', href: 'about.html', num: '01' },
  { id: 'skills', label: 'Skills', href: 'skills.html', num: '02' },
  { id: 'projects', label: 'Projects', href: 'projects.html', num: '03' },
  { id: 'education', label: 'Education', href: 'education.html', num: '04' },
  { id: 'contact', label: 'Contact', href: 'contact.html', num: '05' },
];

/**
 * Injects shared interactive overlays (Mobile Menu, Case Study Modal,
 * Resume Modal, and Ctrl+K Command Palette) cleanly once per page
 * without duplicating large modal markup across 6 HTML files.
 */
export function mountSharedOverlays() {
  const activePage = document.body.dataset.page || 'home';
  const mount = document.getElementById('shared-overlays-mount') || document.body;

  // 1. Mobile Navigation Drawer
  const mobileCloseBtn = el(
    'button',
    {
      className: 'btn--icon',
      attrs: { id: 'mobile-menu-close', type: 'button', 'aria-label': 'Close navigation menu' },
    },
    [createIcon('close')],
  );

  const mobileNavItems = [
    { id: 'home', label: 'Home', href: 'index.html', num: '00' },
    ...NAV_ITEMS,
  ].map((item) =>
    el('li', {}, [
      el(
        'a',
        {
          className: `mobile-nav-link${activePage === item.id ? ' is-active' : ''}`,
          attrs: {
            href: item.href,
            'aria-current': activePage === item.id ? 'page' : undefined,
          },
          dataset: { navLink: item.id },
        },
        [
          el('span', {}, [
            el('span', { className: 'mobile-nav-link__num', text: item.num }),
            item.label,
          ]),
        ],
      ),
    ]),
  );

  const mobileMenu = el(
    'div',
    {
      className: 'overlay hidden no-print',
      attrs: {
        id: 'mobile-menu',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': 'Mobile navigation menu',
      },
    },
    [
      el('div', { className: 'overlay__backdrop', dataset: { closeMobileMenu: '' } }),
      el('div', { className: 'drawer drawer--mobile-nav', attrs: { tabindex: '-1' } }, [
        el('div', { className: 'overview-card__bar' }, [
          el('span', { className: 'brand', text: 'Satyajit Dalua', attrs: { style: 'font-size:1rem;' } }),
          mobileCloseBtn,
        ]),
        el('nav', { attrs: { 'aria-label': 'Mobile navigation' } }, [
          el('ul', { className: 'mobile-nav-list', attrs: { id: 'mobile-nav-list' } }, mobileNavItems),
        ]),
        el('div', { className: 'mobile-nav-foot' }, [
          el(
            'button',
            {
              className: 'btn btn--primary',
              attrs: { type: 'button', 'data-open-resume': '' },
            },
            [el('span', { text: 'View / Download Resume' })],
          ),
          el('p', {
            className: 'footer-meta__sub',
            text: 'Python & Flutter Developer',
            attrs: { style: 'text-align:center;' },
          }),
        ]),
      ]),
    ],
  );

  // 2. Case Study Modal
  const caseStudyModal = el(
    'div',
    {
      className: 'overlay hidden no-print',
      attrs: {
        id: 'case-study-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'case-study-title',
      },
    },
    [
      el('div', { className: 'overlay__backdrop', dataset: { closeCaseStudy: '' } }),
      el('div', { className: 'drawer drawer--case-study', attrs: { tabindex: '-1' } }, [
        el('div', { className: 'drawer__header' }, [
          el('div', { attrs: { id: 'case-study-header-meta' } }),
          el(
            'button',
            {
              className: 'btn--icon',
              attrs: { id: 'case-study-close', type: 'button', 'aria-label': 'Close case study' },
            },
            [createIcon('close')],
          ),
        ]),
        el('div', { className: 'drawer__body', attrs: { id: 'case-study-body' } }),
      ]),
    ],
  );

  // 3. Resume PDF / Printable Modal
  const resumeModal = el(
    'div',
    {
      className: 'overlay overlay--centered overlay--resume hidden',
      attrs: {
        id: 'resume-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-labelledby': 'resume-modal-title',
      },
    },
    [
      el('div', { className: 'overlay__backdrop no-print', dataset: { closeResume: '' } }),
      el('div', { className: 'resume-modal-panel', attrs: { tabindex: '-1' } }, [
        el('div', { className: 'drawer__header no-print' }, [
          el('div', {}, [
            el('h2', {
              className: 'drawer__title',
              text: 'Resume',
              attrs: { id: 'resume-modal-title', style: 'font-size:1.15rem;' },
            }),
            el('p', {
              className: 'overview-card__meta',
              text: 'View, download, or print as PDF',
              attrs: { id: 'resume-modal-subtitle' },
            }),
          ]),
          el('div', {
            className: 'resume-toolbar-actions',
            attrs: { id: 'resume-toolbar-actions' },
          }),
        ]),
        el('div', { className: 'drawer__body', attrs: { id: 'resume-modal-body' } }),
      ]),
    ],
  );

  // 4. Command Palette (Ctrl + K)
  const cmdkModal = el(
    'div',
    {
      className: 'overlay overlay--centered overlay--cmdk hidden no-print',
      attrs: {
        id: 'cmdk-modal',
        role: 'dialog',
        'aria-modal': 'true',
        'aria-label': 'Quick command palette',
      },
    },
    [
      el('div', { className: 'overlay__backdrop', dataset: { closeCmdk: '' } }),
      el('div', { className: 'cmdk-panel', attrs: { tabindex: '-1' } }, [
        el('div', { className: 'cmdk-search' }, [
          createIcon('search'),
          el('input', {
            className: 'cmdk-input',
            attrs: {
              id: 'cmdk-input',
              type: 'text',
              placeholder: 'Jump to page, open project, filter skill, or view resume...',
              autocomplete: 'off',
              'aria-label': 'Search commands',
            },
          }),
          el('button', {
            className: 'btn--cmdk__kbd cmdk-esc',
            text: 'Esc',
            attrs: { id: 'cmdk-close', type: 'button', 'aria-label': 'Close command palette' },
          }),
        ]),
        el('ul', {
          className: 'cmdk-list',
          attrs: { id: 'cmdk-list', role: 'listbox', 'aria-label': 'Quick actions' },
        }),
        el('div', { className: 'cmdk-foot' }, [
          el('span', {}, [el('kbd', { text: '↑↓' }), 'Navigate']),
          el('span', {}, [el('kbd', { text: 'Enter' }), 'Select']),
          el('span', {}, [el('kbd', { text: 'Esc' }), 'Close']),
        ]),
      ]),
    ],
  );

  mount.appendChild(mobileMenu);
  mount.appendChild(caseStudyModal);
  mount.appendChild(resumeModal);
  mount.appendChild(cmdkModal);
}
