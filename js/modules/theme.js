const STORAGE_KEY = 'satyajit-theme';
const SVG_NS = 'http://www.w3.org/2000/svg';

function createThemeSvg(isLight) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '1.75');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  svg.setAttribute('aria-hidden', 'true');

  if (isLight) {
    // Moon icon (currently light -> click to switch to dark)
    const path = document.createElementNS(SVG_NS, 'path');
    path.setAttribute('d', 'M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z');
    svg.appendChild(path);
  } else {
    // Sun icon (currently dark -> click to switch to light)
    const circle = document.createElementNS(SVG_NS, 'circle');
    circle.setAttribute('cx', '12');
    circle.setAttribute('cy', '12');
    circle.setAttribute('r', '4');
    svg.appendChild(circle);

    const rays = document.createElementNS(SVG_NS, 'path');
    rays.setAttribute(
      'd',
      'M12 2v2M12 20v2m-7.07-14.07 1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2m-14.07 7.07 1.41-1.41m11.32-11.32 1.41-1.41',
    );
    svg.appendChild(rays);
  }

  return svg;
}

function setButtonVisual(btn, isLight) {
  if (!btn) return;
  const label = isLight ? 'Switch to dark mode' : 'Switch to light mode';
  btn.setAttribute('aria-label', label);
  btn.setAttribute('title', label);
  btn.setAttribute('aria-pressed', String(isLight));

  if (btn.dataset.themeLabel === 'text') {
    btn.textContent = isLight ? 'Dark Mode' : 'Light Mode';
  } else {
    btn.replaceChildren(createThemeSvg(isLight));
  }
}

export function initTheme() {
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll('[data-theme-toggle]'));

  function getSavedTheme() {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Ignore storage access errors
    }
    return 'dark';
  }

  function applyTheme(theme) {
    const isLight = theme === 'light';
    if (isLight) {
      root.setAttribute('data-theme', 'light');
    } else {
      root.removeAttribute('data-theme');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isLight ? '#F7F8FB' : '#090A0F');
    }

    buttons.forEach((btn) => setButtonVisual(btn, isLight));
  }

  function toggleTheme() {
    const next = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
  }

  applyTheme(getSavedTheme());
  buttons.forEach((btn) => btn.addEventListener('click', toggleTheme));

  return { toggleTheme, applyTheme };
}
