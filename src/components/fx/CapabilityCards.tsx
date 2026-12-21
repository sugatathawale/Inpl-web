import { useCallback, useEffect, useRef, useState, type CSSProperties, type PointerEvent, type TransitionEvent } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionTemplate, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowRight } from '../Icons';
import type { capabilities } from '../../data/content';

type Capability = (typeof capabilities)[number];

/** A card that tilts toward the pointer with a moving glare, and flips to reveal detail. */
function FlipCard({ cap, index, onFlip }: { cap: Capability; index: number; onFlip: (flipped: boolean) => void }) {
  const [flipped, setFlippedState] = useState(false);
  const setFlipped = (next: boolean) => { setFlippedState(next); onFlip(next); };
  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spring = { stiffness: 220, damping: 20 };
  const rotateX = useSpring(useTransform(py, [0, 1], [10, -10]), spring);
  const rotateY = useSpring(useTransform(px, [0, 1], [-12, 12]), spring);
  const glareX = useTransform(px, [0, 1], [0, 100]);
  const glareY = useTransform(py, [0, 1], [0, 100]);
  const glare = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255,255,255,.38), transparent 55%)`;

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    px.set((event.clientX - bounds.left) / bounds.width);
    py.set((event.clientY - bounds.top) / bounds.height);
  };
  const leave = () => { px.set(0.5); py.set(0.5); };

  return (
    <motion.div
      className="cap3d"
      onPointerMove={move}
      onPointerLeave={leave}
      style={{ rotateX, rotateY }}
      initial={{ opacity: 0, y: 60, rotateX: 25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.8, delay: (index % 3) * 0.12, ease: [0.22, 0.61, 0.36, 1] }}
    >
      <motion.div
        className="cap3d__inner"
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
      >
        {/* FRONT */}
        <button type="button" className="cap3d__face cap3d__front" onClick={() => setFlipped(true)} aria-label={`${cap.title} — show details`} inert={flipped}>
          <span className="cap3d__num">{cap.num}</span>
          <h3>{cap.title}</h3>
          <p>{cap.tagline}</p>
          <span className="cap3d__flip">Flip for detail <ArrowRight /></span>
          <motion.span className="cap3d__glare" style={{ background: glare }} aria-hidden="true" />
        </button>
        {/* BACK */}
        <div className="cap3d__face cap3d__back" inert={!flipped}>
          <span className="cap3d__num">{cap.num} · What it produces</span>
          <ul>{cap.produces.split(' · ').map((item) => <li key={item}>{item}</li>)}</ul>
          <q>{cap.entry.replace(/[“”]/g, '')}</q>
          <div className="cap3d__actions">
            <Link to={`/what-we-do#${cap.id}`} aria-label={`Explore ${cap.title}`}>Explore <ArrowRight /></Link>
            <button type="button" onClick={() => setFlipped(false)}>Flip back</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* One card every 0.9s; the slide itself takes 0.45s (see .cap-rail__track in fx.css). */
const STEP_MS = 900;

/**
 * Horizontal rail that advances one card every STEP_MS and loops seamlessly
 * (the list is rendered twice; after the last real card we snap back without a transition).
 * Pauses on hover, keyboard focus, a flipped card, or when scrolled off-screen.
 */
export default function CapabilityCards({ items }: { items: Capability[] }) {
  const count = items.length;
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [flipped, setFlipped] = useState(0);
  const [onScreen, setOnScreen] = useState(false);
  const rail = useRef<HTMLDivElement>(null);
  const paused = hovered || focused || flipped > 0 || !onScreen;

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setOnScreen(entry.isIntersecting), { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setIndex((i) => Math.min(i + 1, count)), STEP_MS);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  /* Re-enable the transition one frame after an instant snap. */
  useEffect(() => {
    if (!instant) return;
    const timer = window.setTimeout(() => setInstant(false), 40);
    return () => window.clearTimeout(timer);
  }, [instant]);

  const onTransitionEnd = (event: TransitionEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget || index < count) return;
    setInstant(true);
    setIndex((i) => i - count);
  };

  const prev = () => {
    if (index > 0) { setIndex(index - 1); return; }
    setInstant(true);
    setIndex(count);
    window.setTimeout(() => setIndex(count - 1), 50);
  };

  const onFlip = useCallback((isFlipped: boolean) => setFlipped((n) => n + (isFlipped ? 1 : -1)), []);
  const active = index % count;

  return (
    <div
      className="cap-rail"
      role="region"
      aria-roledescription="carousel"
      aria-label="Capabilities"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}
    >
      <div className="cap-rail__viewport" ref={rail}>
        <div
          className="cap-rail__track"
          style={{ '--i': index, transition: instant ? 'none' : undefined } as CSSProperties}
          onTransitionEnd={onTransitionEnd}
        >
          {[...items, ...items].map((cap, i) => (
            <div className="cap-rail__slide" key={`${cap.id}-${i}`} aria-hidden={i >= count} inert={i >= count}>
              <FlipCard cap={cap} index={i % count} onFlip={onFlip} />
            </div>
          ))}
        </div>
      </div>

      <div className="coverflow__controls">
        <button type="button" className="coverflow__arrow coverflow__arrow--prev" onClick={prev} aria-label="Previous capability"><ArrowRight /></button>
        <div className="coverflow__dots">
          {items.map((cap, i) => (
            <button
              type="button"
              key={cap.id}
              className={i === active ? 'is-active' : ''}
              onClick={() => setIndex(i)}
              aria-label={`Show ${cap.title}`}
              aria-current={i === active ? 'true' : undefined}
            />
          ))}
        </div>
        <button type="button" className="coverflow__arrow" onClick={() => setIndex((i) => Math.min(i + 1, count))} aria-label="Next capability"><ArrowRight /></button>
      </div>
    </div>
  );
}
