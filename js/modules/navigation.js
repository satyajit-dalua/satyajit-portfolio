import { createDialogController } from '../core/focus-trap.js';

export function initNavigation() {
  const header = document.getElementById('site-header');
  const topBtn = document.getElementById('scroll-top-btn');
  const links = Array.from(document.querySelectorAll('[data-nav-link]'));
  const mobileOverlay = document.getElementById('mobile-menu');
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const currentPage = document.body.dataset.page || 'home';

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('is-scrolled', y > 24);
    topBtn?.classList.toggle('is-visible', y > 360);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  topBtn?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Highlight active navigation link for current page
  links.forEach((link) => {
    const isCurrent = link.dataset.navLink === currentPage;
    link.classList.toggle('is-active', isCurrent);
    if (isCurrent) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });

  if (mobileOverlay && openBtn) {
    const dialog = createDialogController(mobileOverlay, '.mobile-menu-panel');
    openBtn.addEventListener('click', () => dialog.open());
    closeBtn?.addEventListener('click', () => dialog.close());
    mobileOverlay.querySelector('[data-close-mobile]')?.addEventListener('click', () => dialog.close());
    mobileOverlay.addEventListener('click', (e) => {
      if (e.target.closest('a')) dialog.close();
    });
  }
}
