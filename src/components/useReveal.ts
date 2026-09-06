import { useEffect } from 'react';

/**
 * Adds the `in` class to every `.reveal` element as it scrolls into view,
 * staggering siblings that share a parent. Re-runs whenever `deps` change
 * so newly rendered nodes (e.g. filtered gallery items) get observed too.
 */
export function useReveal(deps: unknown[] = []) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'));
    if (!nodes.length) return;

    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('in'));
      return;
    }

    const timers: number[] = [];
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target as HTMLElement;
          const siblings = el.parentElement
            ? Array.from(el.parentElement.children).filter((c) => c.classList.contains('reveal'))
            : [];
          const idx = Math.max(0, siblings.indexOf(el));
          const delay = Math.min(idx, 6) * 70;
          timers.push(window.setTimeout(() => el.classList.add('in'), delay));
          io.unobserve(el);
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' },
    );

    nodes.forEach((n) => io.observe(n));

    /* Safety net: if anything is still hidden (observer never fired, printing,
       or a browser that throttles callbacks), reveal it rather than leave the
       page blank. */
    const failsafe = window.setTimeout(() => {
      nodes.forEach((n) => n.classList.add('in'));
    }, 2500);

    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
      clearTimeout(failsafe);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
