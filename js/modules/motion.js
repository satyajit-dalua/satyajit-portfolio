/**
 * Weighted Lenis smooth scrolling + GSAP ScrollTrigger choreography.
 * Safely respects prefers-reduced-motion and degrades gracefully offline.
 */

export function initMotion() {
  const reduced =
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  // Optional Lenis weighted momentum scrolling
  if (typeof window.Lenis === 'function') {
    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    const raf = (time) => {
      lenis.raf(time);
      window.requestAnimationFrame(raf);
    };
    window.requestAnimationFrame(raf);

    // Smooth anchor navigation with Lenis
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      anchor.addEventListener('click', (event) => {
        const href = anchor.getAttribute('href');
        if (!href || href === '#') return;
        const target = document.querySelector(href);
        if (!target) return;
        event.preventDefault();
        lenis.scrollTo(target, { offset: -64 });
      });
    });
  }

  // Optional GSAP + ScrollTrigger reveals
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return;

  gsap.registerPlugin(ScrollTrigger);
  const mm = gsap.matchMedia();

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.from('[data-hero-anim]', {
      y: 20,
      opacity: 0,
      duration: 0.72,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    });

    gsap.utils.toArray('[data-reveal]').forEach((node) => {
      gsap.from(node, {
        y: 26,
        opacity: 0,
        duration: 0.65,
        ease: 'power2.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: node,
          start: 'top 86%',
          once: true,
        },
      });
    });

    gsap.to('#hero-canvas-wrap', {
      y: 90,
      opacity: 0.25,
      ease: 'none',
      scrollTrigger: {
        trigger: '#home',
        start: 'top top',
        end: 'bottom top',
        scrub: 0.5,
      },
    });
  });
}
