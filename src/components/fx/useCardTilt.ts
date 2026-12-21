import { useEffect } from 'react';

/* Cards across the site that tilt toward the cursor (the capability rail has its own). */
const SELECTOR = [
  '.card', '.step', '.model', '.work-card', '.founder', '.exp', '.persp',
  '.loop-node', '.prob', '.gap-col', '.chapter-svc', '.gate-card', '.layer-item',
].join(',');

const MAX_TILT = 7;

/**
 * One delegated pointer listener for the whole document: the card under a mouse pointer
 * tilts in 3D and a light sheen follows the cursor. Writes only CSS variables, batched to
 * one rAF, so it never triggers layout. Touch and reduced-motion users are left alone.
 */
export function useCardTilt() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;

    let current: HTMLElement | null = null;
    let frame = 0;
    let lastX = 0;
    let lastY = 0;

    const release = (el: HTMLElement) => {
      el.classList.remove('tilt-on');
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
    };

    const apply = () => {
      frame = 0;
      if (!current) return;
      const rect = current.getBoundingClientRect();
      const x = (lastX - rect.left) / rect.width;
      const y = (lastY - rect.top) / rect.height;
      current.style.setProperty('--rx', `${((0.5 - y) * MAX_TILT * 2).toFixed(2)}deg`);
      current.style.setProperty('--ry', `${((x - 0.5) * MAX_TILT * 2).toFixed(2)}deg`);
      current.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`);
      current.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const target = (event.target as Element | null)?.closest<HTMLElement>(SELECTOR) ?? null;
      if (target !== current) {
        if (current) release(current);
        current = target;
        if (current) {
          if (getComputedStyle(current).position === 'static') current.style.position = 'relative';
          current.classList.add('tilt-card', 'tilt-on');
        }
      }
      if (!current) return;
      lastX = event.clientX;
      lastY = event.clientY;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => { if (current) { release(current); current = null; } };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(frame);
      if (current) release(current);
    };
  }, []);
}
