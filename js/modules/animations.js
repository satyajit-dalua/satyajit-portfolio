/**
 * Progressive scroll reveals & pointer-only card spotlight glow.
 * Respects prefers-reduced-motion automatically.
 */

export function initAnimations() {
  const reducedMotion =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const revealTargets = Array.from(document.querySelectorAll('[data-reveal]'));

  if (!reducedMotion && 'IntersectionObserver' in window && revealTargets.length > 0) {
    revealTargets.forEach((node) => node.classList.add('reveal-ready'));

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    );

    revealTargets.forEach((node) => observer.observe(node));
  }

  // GPU-composited scroll progress bar
  const progressBar = document.getElementById('scroll-progress');
  if (progressBar) {
    let ticking = false;
    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      ticking = false;
    };
    updateProgress();
    window.addEventListener(
      'scroll',
      () => {
        if (!ticking) {
          ticking = true;
          window.requestAnimationFrame(updateProgress);
        }
      },
      { passive: true },
    );
  }

  // Pointer-only radial spotlight tracking (delegated for dynamic cards)
  const finePointer =
    window.matchMedia &&
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (finePointer) {
    document.addEventListener(
      'pointermove',
      (event) => {
        const card = event.target.closest?.('.spotlight-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
        card.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
      },
      { passive: true },
    );
  }
}
