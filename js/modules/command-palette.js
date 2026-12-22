import { PROFILE, PROJECTS, SKILL_GROUPS } from '../data/portfolio-data.js';
import { clearNode, el } from '../core/dom.js';
import { createIcon } from '../core/icons.js';
import { createDialogController } from '../core/focus-trap.js';

export function initCommandPalette(onOpenProject, onToggleTheme) {
  const overlay = document.getElementById('cmdk-modal');
  const trigger = document.getElementById('cmdk-trigger');
  const closeBtn = document.getElementById('cmdk-close');
  const input = document.getElementById('cmdk-input');
  const list = document.getElementById('cmdk-list');

  if (!overlay || !input || !list) return;

  const dialog = createDialogController(overlay, '.cmdk-panel');
  const isProjectsPage = document.body.dataset.page === 'projects';

  function navigateTo(url) {
    window.location.href = url;
  }

  const commands = [
    // Pages
    { label: 'Home', group: 'Page', icon: 'compass', run: () => navigateTo('index.html') },
    { label: 'About', group: 'Page', icon: 'eye', run: () => navigateTo('about.html') },
    { label: 'Skills', group: 'Page', icon: 'terminal', run: () => navigateTo('skills.html') },
    { label: 'Projects', group: 'Page', icon: 'layers', run: () => navigateTo('projects.html') },
    { label: 'Assistive Tech Ecosystem', group: 'Story', icon: 'zap', run: () => navigateTo('projects.html#ecosystem') },
    { label: 'Live Currency Converter Demo', group: 'Demo', icon: 'swap', run: () => navigateTo('projects.html#live-demo') },
    { label: 'Education', group: 'Page', icon: 'graduation', run: () => navigateTo('education.html') },
    { label: 'Contact', group: 'Page', icon: 'mail', run: () => navigateTo('contact.html') },
    // Resume & Theme
    {
      label: 'View / Download Resume',
      group: 'Action',
      icon: 'fileText',
      run: () => {
        const resumeBtn = document.querySelector('[data-open-resume]');
        resumeBtn?.click();
      },
    },
    ...(typeof onToggleTheme === 'function'
      ? [
          {
            label: 'Toggle Dark / Light Theme',
            group: 'Theme',
            icon: 'sun',
            keywords: 'dark light mode appearance color',
            run: () => onToggleTheme(),
          },
        ]
      : []),
    ...(PROFILE.email
      ? [
          {
            label: `Copy Email (${PROFILE.email})`,
            group: 'Action',
            icon: 'copy',
            run: async () => {
              try {
                await navigator.clipboard.writeText(PROFILE.email);
              } catch {
                // Silent fallback if denied
              }
            },
          },
        ]
      : []),
    // Projects (open modal directly on projects page, or deep-link cross-page)
    ...PROJECTS.map((project) => ({
      label: `${project.title} — Case Study`,
      group: 'Project',
      icon: 'code',
      keywords: `${project.category} ${project.techStack.join(' ')}`,
      run: () => {
        if (isProjectsPage && typeof onOpenProject === 'function') {
          onOpenProject(project);
        } else {
          navigateTo(`projects.html#project=${encodeURIComponent(project.id)}`);
        }
      },
    })),
    // Skills (cross-page highlight via ?skill=)
    ...SKILL_GROUPS.flatMap((group) =>
      group.skills.map((skill) => ({
        label: `Projects using ${skill.name}`,
        group: 'Skill',
        icon: 'terminal',
        run: () => navigateTo(`projects.html?skill=${encodeURIComponent(skill.name)}`),
      })),
    ),
  ];

  let filtered = [...commands];
  let selectedIndex = 0;

  function renderList() {
    clearNode(list);

    if (filtered.length === 0) {
      list.appendChild(
        el('li', { className: 'cmdk-empty', text: 'No matching pages, projects, or skills.' }),
      );
      return;
    }

    filtered.forEach((cmd, idx) => {
      const btn = el(
        'button',
        {
          className: `cmdk-item${idx === selectedIndex ? ' is-selected' : ''}`,
          attrs: {
            type: 'button',
            role: 'option',
            'aria-selected': idx === selectedIndex ? 'true' : 'false',
          },
          dataset: { cmdIndex: idx },
        },
        [
          el('span', { className: 'cmdk-item__left' }, [
            createIcon(cmd.icon),
            el('span', { text: cmd.label }),
          ]),
          el('span', { className: 'cmdk-item__group', text: cmd.group }),
        ],
      );
      list.appendChild(el('li', {}, [btn]));
    });

    const activeItem = list.querySelector('.cmdk-item.is-selected');
    activeItem?.scrollIntoView({ block: 'nearest' });
  }

  function applyFilter() {
    const query = input.value.trim().toLowerCase();
    filtered = query
      ? commands.filter((cmd) => {
          const haystack = `${cmd.label} ${cmd.group} ${cmd.keywords || ''}`.toLowerCase();
          return haystack.includes(query);
        })
      : [...commands];
    selectedIndex = 0;
    renderList();
  }

  function execute(index) {
    const cmd = filtered[index];
    if (!cmd) return;
    dialog.close();
    window.setTimeout(() => cmd.run(), 40);
  }

  function openPalette() {
    input.value = '';
    applyFilter();
    dialog.open();
    window.setTimeout(() => input.focus(), 40);
  }

  document.addEventListener('keydown', (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      if (dialog.isOpen()) {
        dialog.close();
      } else {
        openPalette();
      }
    }
  });

  trigger?.addEventListener('click', openPalette);
  closeBtn?.addEventListener('click', () => dialog.close());
  overlay.querySelector('[data-close-cmdk]')?.addEventListener('click', () => dialog.close());

  input.addEventListener('input', applyFilter);

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filtered.length === 0) return;
      selectedIndex = (selectedIndex + 1) % filtered.length;
      renderList();
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filtered.length === 0) return;
      selectedIndex = (selectedIndex - 1 + filtered.length) % filtered.length;
      renderList();
    } else if (event.key === 'Enter') {
      event.preventDefault();
      execute(selectedIndex);
    }
  });

  list.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-cmd-index]');
    if (!btn) return;
    execute(Number(btn.dataset.cmdIndex));
  });
}
