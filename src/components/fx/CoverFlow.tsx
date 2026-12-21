import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, type PanInfo } from 'framer-motion';
import { ArrowRight } from '../Icons';

type Photo = { src: string; alt: string; label: string };

/**
 * 3D cover-flow: the active photo comes forward, neighbours fan out in depth.
 * Auto-advances, pauses on hover, and supports drag/swipe, arrows and keys.
 */
export default function CoverFlow({ photos }: { photos: Photo[] }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = photos.length;

  const go = useCallback((step: number) => setActive((i) => (i + step + count) % count), [count]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => go(1), 2400);
    return () => window.clearInterval(timer);
  }, [paused, go]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -60) go(1);
    else if (info.offset.x > 60) go(-1);
  };

  return (
    <div
      className="coverflow"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(1);
        if (event.key === 'ArrowLeft') go(-1);
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="Highlights from the field"
    >
      <motion.div className="coverflow__stage" drag="x" dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15} onDragEnd={onDragEnd}>
        {photos.map((photo, index) => {
          /* Shortest signed distance on a ring, so the loop wraps smoothly. */
          let offset = index - active;
          if (offset > count / 2) offset -= count;
          if (offset < -count / 2) offset += count;
          const abs = Math.abs(offset);
          const isActive = offset === 0;

          return (
            <motion.div
              key={photo.src}
              className="coverflow__card"
              animate={{
                x: `${offset * 58}%`,
                z: -abs * 220,
                rotateY: offset * -38,
                scale: isActive ? 1 : 0.86,
                opacity: abs > 2 ? 0 : 1 - abs * 0.18,
              }}
              transition={{ type: 'spring', stiffness: 210, damping: 26 }}
              style={{ zIndex: 10 - abs, pointerEvents: abs > 2 ? 'none' : 'auto' }}
              onClick={() => !isActive && setActive(index)}
              aria-hidden={!isActive}
            >
              <img src={photo.src} alt={isActive ? photo.alt : ''} draggable={false} loading="lazy" />
              <span className="coverflow__shine" />
              <div className="coverflow__meta">
                <span>{photo.label}</span>
                {isActive && <Link to="/gallery" tabIndex={0}>Open gallery <ArrowRight /></Link>}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <div className="coverflow__controls">
        <button type="button" className="coverflow__arrow coverflow__arrow--prev" onClick={() => go(-1)} aria-label="Previous photo"><ArrowRight /></button>
        <div className="coverflow__dots">
          {photos.map((photo, index) => (
            <button
              type="button"
              key={photo.src}
              className={index === active ? 'is-active' : ''}
              onClick={() => setActive(index)}
              aria-label={`Show photo ${index + 1}`}
              aria-current={index === active ? 'true' : undefined}
            />
          ))}
        </div>
        <button type="button" className="coverflow__arrow" onClick={() => go(1)} aria-label="Next photo"><ArrowRight /></button>
      </div>
    </div>
  );
}
