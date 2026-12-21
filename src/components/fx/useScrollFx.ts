import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { introRemainingMs } from './introTiming';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/* Headings that get the line-by-line reveal on every page. */
const SPLIT_SELECTOR = 'main h1, main .section-head h2, main [data-split]';

/** Wraps each word in a clipping span so it can rise into view. Runs once per heading. */
function splitWords(heading: HTMLElement) {
  if (heading.dataset.splitDone) return;
  heading.setAttribute('aria-label', heading.textContent ?? '');
  const wrap = (node: Node) => {
    Array.from(node.childNodes).forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const fragment = document.createDocumentFragment();
        (child.textContent ?? '').split(/(\s+)/).forEach((part) => {
          if (!part.trim()) { fragment.append(part); return; }
          const outer = document.createElement('span');
          outer.className = 'split-word';
          outer.setAttribute('aria-hidden', 'true');
          const inner = document.createElement('span');
          inner.textContent = part;
          outer.append(inner);
          fragment.append(outer);
        });
        child.replaceWith(fragment);
      } else {
        wrap(child);
      }
    });
  };
  wrap(heading);
  heading.dataset.splitDone = 'true';
}

/**
 * Page-wide scroll choreography. `key` (the route) re-runs it for each page.
 *  - h1 / section headings rise in word by word; an <em> inside gets a drawn underline
 *  - [data-count] numbers count up from zero when they scroll into view
 *  - [data-parallax] elements drift at their own speed
 *  - .ribbon skews with scroll velocity
 */
export function useScrollFx(key: string) {
  useGSAP(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Count-ups: the real number is in the markup, so no-JS / reduced motion just shows it. */
    gsap.utils.toArray<HTMLElement>('[data-count]').forEach((el) => {
      const target = Number(el.dataset.count);
      if (reduced || !Number.isFinite(target)) return;
      const counter = { value: 0 };
      el.textContent = '0';
      gsap.to(counter, {
        value: target,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        onUpdate: () => { el.textContent = Math.round(counter.value).toLocaleString('en-IN'); },
      });
    });

    if (reduced) return;

    /* The first-visit logo intro covers the hero — start its heading once it clears. */
    const introDelay = introRemainingMs() / 1000;

    gsap.utils.toArray<HTMLElement>(SPLIT_SELECTOR).forEach((heading) => {
      splitWords(heading);
      const isHero = heading.closest('.hero, .page-head') !== null;
      gsap.from(heading.querySelectorAll('.split-word > span'), {
        yPercent: 110,
        rotate: 6,
        opacity: 0,
        duration: 0.9,
        ease: 'power4.out',
        stagger: 0.05,
        delay: isHero ? introDelay + 0.1 : 0,
        scrollTrigger: isHero ? undefined : { trigger: heading, start: 'top 85%' },
        onComplete: () => heading.classList.add('is-drawn'),
      });
    });

    gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
      gsap.to(el, {
        yPercent: Number(el.dataset.parallax) || -12,
        ease: 'none',
        scrollTrigger: { trigger: el, start: 'top bottom', end: 'bottom top', scrub: true },
      });
    });

    const ribbon = document.querySelector<HTMLElement>('.ribbon-track');
    if (ribbon) {
      const skew = gsap.quickTo(ribbon, 'skewX', { duration: 0.4, ease: 'power3' });
      const settle = gsap.delayedCall(0.15, () => skew(0)).pause();
      ScrollTrigger.create({
        onUpdate: (self) => {
          skew(gsap.utils.clamp(-12, 12, self.getVelocity() / -250));
          settle.restart(true);
        },
      });
    }

    /* Images and lazy chunks shift layout after first paint — re-measure triggers. */
    const refresh = window.setTimeout(() => ScrollTrigger.refresh(), 600);
    return () => window.clearTimeout(refresh);
  }, { dependencies: [key], revertOnUpdate: true });
}
