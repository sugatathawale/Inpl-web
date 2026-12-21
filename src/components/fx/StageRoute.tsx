import { useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Step } from '../../data/content';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/*
 * A road laid flat on a tilted 3D plane. Scrolling drives a courier along it; the
 * "camera" (the plane's transform) follows the courier, so the road ahead recedes
 * into the distance and each stage's signpost rises past you.
 *
 * World units: 1000 wide. Stage 1 sits nearest the viewer (largest y); travelling
 * forward means decreasing y, i.e. further into the screen.
 */
const W = 1000;
const GAP = 560;
const LEAD = 420;
const X = [330, 670];

function layout(count: number) {
  const height = LEAD * 2 + GAP * (count - 1);
  const stops = Array.from({ length: count }, (_, i) => ({ x: X[i % 2], y: height - LEAD - i * GAP, side: i % 2 ? 1 : -1 }));
  let d = `M500 ${height + 200} C500 ${height - 120} ${stops[0].x} ${stops[0].y + 260} ${stops[0].x} ${stops[0].y}`;
  for (let i = 1; i < count; i += 1) {
    const a = stops[i - 1];
    const b = stops[i];
    d += ` C${a.x} ${a.y - GAP / 2} ${b.x} ${b.y + GAP / 2} ${b.x} ${b.y}`;
  }
  const last = stops[count - 1];
  d += ` C${last.x} ${last.y - 260} 500 ${-60} 500 ${-400}`;
  return { height, stops, d };
}

const SAMPLES = 1200;

export default function StageRoute({ steps }: { steps: Step[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const { height, stops, d } = layout(steps.length);

  useGSAP(() => {
    const el = root.current;
    if (!el) return;
    const cam = el.querySelector<HTMLElement>('.stage-route__world');
    const courier = el.querySelector<HTMLElement>('.stage-route__courier');
    const path = el.querySelector<SVGPathElement>('.stage-route__center');
    const fill = el.querySelector<HTMLElement>('.stage-route__progress i');
    if (!cam || !courier || !path || !fill) return;

    /* Sample the road once; per-frame work is then just array lookups. */
    const length = path.getTotalLength();
    const xs = new Float32Array(SAMPLES + 1);
    const ys = new Float32Array(SAMPLES + 1);
    for (let i = 0; i <= SAMPLES; i += 1) {
      const pt = path.getPointAtLength((i / SAMPLES) * length);
      xs[i] = pt.x;
      ys[i] = pt.y;
    }
    const nearest = (x: number, y: number) => {
      let best = 0;
      let bestD = Infinity;
      for (let i = 0; i <= SAMPLES; i += 1) {
        const dist = Math.hypot(xs[i] - x, ys[i] - y);
        if (dist < bestD) { bestD = dist; best = i; }
      }
      return best;
    };
    const stopIdx = stops.map((s) => nearest(s.x, s.y));
    /* Start a little before stage 1 and finish just past the last stage. */
    const from = Math.max(0, stopIdx[0] - 60);
    const to = Math.min(SAMPLES, stopIdx[stopIdx.length - 1] + 40);

    let current = -1;
    const render = (p: number) => {
      const i = Math.round(from + (to - from) * p);
      const j = Math.min(i + 4, SAMPLES);
      const k = j === i ? i - 4 : i;
      const heading = Math.atan2(ys[j] - ys[k], xs[j] - xs[k]);
      const cx = xs[i];
      const cy = ys[i];
      /* Bank the camera gently into each curve; road heading "straight ahead" is −90°. */
      const bank = ((heading * 180) / Math.PI + 90) * -0.35;
      cam.style.transform = `rotateX(60deg) rotateZ(${bank.toFixed(2)}deg) translate3d(${(-cx).toFixed(1)}px,${(-cy).toFixed(1)}px,0)`;
      courier.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0) translate(-50%,-50%) rotate(${((heading * 180) / Math.PI).toFixed(1)}deg)`;
      fill.style.transform = `scaleX(${p.toFixed(4)})`;

      /* Active stage = the last one the courier has reached (or is about to). */
      let next = 0;
      stopIdx.forEach((s, n) => { if (i >= s - 70) next = n; });
      if (next !== current) {
        current = next;
        setActive(next);
      }
    };

    const mm = gsap.matchMedia();
    mm.add('(min-width: 861px) and (prefers-reduced-motion: no-preference)', () => {
      el.classList.add('is-live');
      const state = { p: 0 };
      render(0);
      gsap.to(state, {
        p: 1,
        ease: 'none',
        onUpdate: () => render(state.p),
        scrollTrigger: {
          trigger: el,
          start: 'top top+=78',
          end: () => `+=${window.innerHeight * steps.length * 0.6}`,
          pin: true,
          scrub: 0.7,
          snap: { snapTo: stopIdx.map((s) => Math.min(1, Math.max(0, (s - from) / (to - from)))), inertia: false, duration: { min: 0.25, max: 0.6 }, delay: 0.12, ease: 'power2.out' },
          invalidateOnRefresh: true,
        },
      });
      return () => el.classList.remove('is-live');
    });
    return () => mm.revert();
  }, { scope: root });

  const step = steps[active];

  return (
    <div className="stage-route" ref={root}>
      {/* Desktop: the 3D drive. */}
      <div className="stage-route__view" aria-hidden="true">
        <div className="stage-route__sky" />
        <div className="stage-route__world" style={{ width: W, height }}>
          <svg className="stage-route__road" viewBox={`0 0 ${W} ${height}`} width={W} height={height}>
            <path className="stage-route__shoulder" d={d} />
            <path className="stage-route__asphalt" d={d} />
            <path className="stage-route__center" d={d} />
          </svg>
          {stops.map((s, i) => (
            <div
              key={steps[i].tag}
              className={`stage-route__sign stage-route__sign--${s.side > 0 ? 'right' : 'left'}${i === active ? ' is-active' : ''}${i < active ? ' is-passed' : ''}`}
              style={{ left: s.x, top: s.y }}
            >
              <span className="stage-route__pin" />
              <div className="stage-route__post">
                <div className="stage-route__board">
                  <span>{String(i + 1).padStart(2, '0')}</span>
                  <strong>{steps[i].tag.split('·')[1]?.trim()}</strong>
                </div>
              </div>
            </div>
          ))}
          <div className="stage-route__courier">
            <svg viewBox="0 0 60 32">
              <rect x="2" y="3" width="56" height="26" rx="9" fill="#d1663a" />
              <rect x="36" y="6" width="14" height="20" rx="4" fill="#0d3436" opacity=".85" />
              <rect x="10" y="7" width="20" height="18" rx="4" fill="#fff4e4" opacity=".9" />
              <rect x="52" y="6" width="5" height="5" rx="2" fill="#fff3c4" />
              <rect x="52" y="21" width="5" height="5" rx="2" fill="#fff3c4" />
            </svg>
            <span className="stage-route__beam" />
          </div>
        </div>
        <div className="stage-route__fog" />
      </div>

      {/* The current stage, crisp and readable over the scene. */}
      <aside className="stage-route__hud" aria-live="polite">
        <div className="stage-route__count">Stage <b>{String(active + 1).padStart(2, '0')}</b> / {String(steps.length).padStart(2, '0')}</div>
        <div className="stage-route__card" key={active}>
          <span className="step-tag">{step.tag}</span>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
          <div className="step-out"><em>Output →</em> {step.output}</div>
        </div>
        <div className="stage-route__progress"><i /></div>
        <p className="stage-route__hint">Scroll to drive the route</p>
      </aside>

      {/* Mobile / reduced motion: the plain grid. */}
      <div className="steps stage-route__fallback">
        {steps.map((s) => (
          <article className="step reveal" key={s.tag}>
            <span className="step-tag">{s.tag}</span>
            <h3>{s.title}</h3>
            <p>{s.body}</p>
            <div className="step-out"><em>Output →</em> {s.output}</div>
          </article>
        ))}
      </div>
    </div>
  );
}
