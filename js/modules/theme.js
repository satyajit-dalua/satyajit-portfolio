import { clearNode } from '../core/dom.js';
import { createIcon } from '../core/icons.js';

const STORAGE_KEY = 'satyajit-portfolio-theme-v2';

/**
 * Industrial Technical Light (default — matches approved mockup)
 * and Dark Graphite switcher with localStorage persistence.
 */
export function initTheme() {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;

  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  }

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
    } else {
      root.removeAttribute('data-theme');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'dark' ? '#0F1011' : '#F4F4F2');
    }

    if (toggleBtn) {
      clearNode(toggleBtn);
      toggleBtn.appendChild(createIcon(theme === 'dark' ? 'sun' : 'moon'));
      toggleBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
      );
      toggleBtn.setAttribute(
        'title',
        theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
      );
    }
  }

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage errors
    }
  }

  applyTheme(getSavedTheme());
  toggleBtn?.addEventListener('click', toggleTheme);

  return { toggleTheme };
}
