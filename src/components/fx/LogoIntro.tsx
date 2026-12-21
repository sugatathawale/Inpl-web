import { useEffect, useRef, useState } from 'react';
import { ASSEMBLE_MS, EXIT_MS, HOLD_MS, INTRO_PLAYS as PLAYS, signalIntroSettled } from './introTiming';

const STAGGER = 0.35;
const easeOutCubic = (t: number) => 1 - (1 - t) ** 3;

/**
 * Intro: dots fly in and settle into the INPL logo, the crisp logo holds for a beat,
 * then the curtain opens onto the hero.
 *
 * Kept smooth by: ~700 dots in typed arrays, dots grouped by colour so each frame is a
 * handful of fill() calls instead of one per dot, and a 1.5× DPR cap on the canvas.
 * The heavy WebGL globe waits until this finishes (see Home), so the main thread is free.
 */
export default function LogoIntro() {
  const [phase, setPhase] = useState<'off' | 'play' | 'exit'>(PLAYS ? 'play' : 'off');
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (phase === 'off') { signalIntroSettled(); return; } /* also covers click-to-skip */
    document.documentElement.classList.add('intro-lock');
    return () => document.documentElement.classList.remove('intro-lock');
  }, [phase]);

  useEffect(() => {
    if (!PLAYS) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !ctx) return;

    let frame = 0;
    let cancelled = false;
    const timers: number[] = [];
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const image = new Image();
    image.decoding = 'async';
    image.src = '/img/logo.png';
    image.onload = () => {
      if (cancelled) return;
      /* Sample the logo's opaque pixels on a grid; each sample becomes a dot. */
      const logoW = Math.min(width * 0.42, 340);
      const logoH = logoW * (image.naturalHeight / image.naturalWidth);
      const sampler = document.createElement('canvas');
      sampler.width = Math.round(logoW);
      sampler.height = Math.round(logoH);
      const sctx = sampler.getContext('2d', { willReadFrequently: true })!;
      sctx.drawImage(image, 0, 0, sampler.width, sampler.height);
      const data = sctx.getImageData(0, 0, sampler.width, sampler.height).data;
      const step = Math.max(4, Math.round(logoW / 72));
      const radius = step * 0.44;
      const ox = (width - logoW) / 2;
      const oy = (height - logoH) / 2;

      /* Group dots by (quantised) colour → one path + one fill per colour per frame. */
      const groups = new Map<string, number[]>();
      for (let y = 0; y < sampler.height; y += step) {
        for (let x = 0; x < sampler.width; x += step) {
          const o = (y * sampler.width + x) * 4;
          if (data[o + 3] < 140) continue;
          const q = (v: number) => Math.min(255, Math.round(v / 24) * 24);
          const key = `rgb(${q(data[o])},${q(data[o + 1])},${q(data[o + 2])})`;
          const angle = Math.random() * Math.PI * 2;
          const dist = Math.max(width, height) * (0.4 + Math.random() * 0.45);
          const list = groups.get(key) ?? [];
          list.push(ox + x, oy + y, width / 2 + Math.cos(angle) * dist, height / 2 + Math.sin(angle) * dist, Math.random() * STAGGER);
          groups.set(key, list);
        }
      }
      const batches = Array.from(groups, ([color, list]) => ({ color, d: Float32Array.from(list) }));

      const begin = performance.now();
      const draw = (now: number) => {
        const t = Math.min(1, (now - begin) / ASSEMBLE_MS);
        ctx.clearRect(0, 0, width, height);
        ctx.globalAlpha = Math.min(1, t * 4);
        for (const { color, d } of batches) {
          ctx.fillStyle = color;
          ctx.beginPath();
          for (let i = 0; i < d.length; i += 5) {
            const k = easeOutCubic(Math.min(1, Math.max(0, (t - d[i + 4]) / (1 - STAGGER))));
            const x = d[i + 2] + (d[i] - d[i + 2]) * k;
            const y = d[i + 3] + (d[i + 1] - d[i + 3]) * k;
            const r = radius * (1.6 - k * 0.6);
            ctx.moveTo(x + r, y);
            ctx.arc(x, y, r, 0, Math.PI * 2);
          }
          ctx.fill();
        }
        if (t < 1) frame = requestAnimationFrame(draw);
        else {
          canvas.classList.add('is-settled'); /* swap the dots for the crisp logo */
          signalIntroSettled();
          /* The pause is measured from the moment the logo is fully built, so it's never cut short. */
          timers.push(window.setTimeout(() => setPhase('exit'), HOLD_MS));
          timers.push(window.setTimeout(() => setPhase('off'), HOLD_MS + EXIT_MS));
        }
      };
      frame = requestAnimationFrame(draw);
    };
    /* If the logo can't load, don't hold the visitor hostage. */
    image.onerror = () => { signalIntroSettled(); if (!cancelled) setPhase('off'); };

    return () => { cancelled = true; cancelAnimationFrame(frame); timers.forEach(clearTimeout); };
  }, []);

  if (phase === 'off') return null;

  return (
    <div className={`logo-intro${phase === 'exit' ? ' is-exiting' : ''}`} onClick={() => setPhase('off')} aria-hidden="true">
      <canvas ref={canvasRef} className="logo-intro__dots" />
      <img className="logo-intro__logo" src="/img/logo.png" alt="" />
      <span className="logo-intro__tag">Impact Niti Policy Lab</span>
    </div>
  );
}
