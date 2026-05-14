/* ============================================================
   MODULE — Scroll-driven fade-in animations
   Uses IntersectionObserver; no libraries required.
   ============================================================ */

const OBSERVER_OPTIONS = {
  threshold: 0.1,
  rootMargin: '0px 0px -40px 0px',
};

export function initAnimations() {
  const elements = document.querySelectorAll('.fade-in');
  if (!elements.length) return;

  const observer = new IntersectionObserver(onIntersect, OBSERVER_OPTIONS);
  elements.forEach(el => observer.observe(el));
}

function onIntersect(entries) {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;

    // Stagger siblings so they cascade in sequence
    const siblings = Array.from(
      entry.target.parentElement.querySelectorAll('.fade-in')
    );
    const index = siblings.indexOf(entry.target);
    entry.target.style.transitionDelay = `${index * 0.08}s`;
    entry.target.classList.add('visible');

    // Once visible, no need to keep observing
    this.unobserve(entry.target);
  });
}
