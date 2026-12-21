import { useRef, useState, type MouseEvent, type PointerEvent, type ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';

type Particle = { id: number; x: number; y: number; angle: number; distance: number; color: string };

const COLORS = ['#d1663a', '#c9a65a', '#2b7470', '#f3e2d8'];

/**
 * A CTA that is pulled toward the cursor and bursts into particles on click before navigating.
 * Internal paths (`/contact`) route in-app; external URLs (e.g. WhatsApp) open in a new tab.
 */
export default function MagneticButton({ to, children, className = 'btn-ember' }: { to: string; children: ReactNode; className?: string }) {
  const external = /^https?:\/\//.test(to);
  const ref = useRef<HTMLAnchorElement>(null);
  const navigate = useNavigate();
  const [particles, setParticles] = useState<Particle[]>([]);
  const x = useSpring(useMotionValue(0), { stiffness: 260, damping: 15 });
  const y = useSpring(useMotionValue(0), { stiffness: 260, damping: 15 });

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    const bounds = ref.current!.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.35);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.45);
  };
  const leave = () => { x.set(0); y.set(0); };

  const burst = (event: MouseEvent<HTMLAnchorElement>) => {
    /* Let modified clicks (new tab etc.) behave normally. */
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    /* External links open immediately in a new tab (popup blockers reject a delayed
       window.open), and the burst plays on this page at the same time. */
    if (!external) event.preventDefault();
    const bounds = ref.current!.getBoundingClientRect();
    const originX = event.clientX ? event.clientX - bounds.left : bounds.width / 2;
    const originY = event.clientY ? event.clientY - bounds.top : bounds.height / 2;
    const now = Date.now();
    setParticles(Array.from({ length: 22 }, (_, i) => ({
      id: now + i,
      x: originX,
      y: originY,
      angle: (i / 22) * Math.PI * 2 + Math.random() * 0.3,
      distance: 50 + Math.random() * 70,
      color: COLORS[i % COLORS.length],
    })));
    if (external) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => navigate(to), reduced ? 0 : 520);
  };

  return (
    <motion.a
      ref={ref}
      href={to}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn ${className} magnetic`}
      style={{ x, y }}
      onPointerMove={move}
      onPointerLeave={leave}
      onClick={burst}
      whileTap={{ scale: 0.94 }}
    >
      <span className="magnetic__label">{children}</span>
      <AnimatePresence>
        {particles.map((p) => (
          <motion.span
            key={p.id}
            className="magnetic__particle"
            style={{ left: p.x, top: p.y, background: p.color }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
            animate={{ x: Math.cos(p.angle) * p.distance, y: Math.sin(p.angle) * p.distance, scale: 0, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            onAnimationComplete={() => setParticles((all) => all.filter((item) => item.id !== p.id))}
          />
        ))}
      </AnimatePresence>
    </motion.a>
  );
}
