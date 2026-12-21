import { useEffect, useRef, type PointerEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from './Icons';

/*
 * Every coordinate lives in one 1200 × 520 space. The board is locked to the same
 * aspect ratio and the SVG scales uniformly, so a stop at (x, y) always sits
 * exactly on the road — at any screen width.
 */
const W = 1200;
const H = 520;

/* Stops sit on the road's peaks (label above) and valleys (label below). */
const ROUTES = [
  { to: '/about', num: '01', title: 'About', note: 'Who we are & why', x: 150, y: 230, side: 'up' },
  { to: '/what-we-do', num: '02', title: 'What We Do', note: 'Six capabilities', x: 390, y: 370, side: 'down' },
  { to: '/how-we-work', num: '03', title: 'How We Work', note: 'Six stages, one chain', x: 620, y: 210, side: 'up' },
  { to: '/political', num: '04', title: 'Political Strategy', note: 'Leadership & campaigns', x: 850, y: 360, side: 'down' },
  { to: '/insights', num: '05', title: 'Insights & Work', note: 'Field stories', x: 1070, y: 190, side: 'up' },
] as const;

const ROAD = [
  'M-40 330',
  'C40 330 70 230 150 230',
  'C260 230 280 370 390 370',
  'C500 370 510 210 620 210',
  'C730 210 740 360 850 360',
  'C960 360 970 190 1070 190',
  'C1160 190 1200 240 1260 260',
].join(' ');

const pct = (value: number, total: number) => `${(value / total) * 100}%`;

export default function PracticeRoute() {
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const board = boardRef.current;
    if (!board) return;
    const stops = Array.from(board.querySelectorAll<HTMLElement>('.journey-stop'));
    const path = board.querySelector<SVGPathElement>('.journey-road-center');
    const courier = board.querySelector<HTMLElement>('.journey-courier');

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !path || !courier) {
      board.classList.add('journey-board--active');
      return;
    }

    /* Sample the road once into a lookup table — getPointAtLength is too slow to call per frame. */
    const SAMPLES = 900;
    const length = path.getTotalLength();
    const xs = new Float32Array(SAMPLES + 1);
    const ys = new Float32Array(SAMPLES + 1);
    for (let i = 0; i <= SAMPLES; i += 1) {
      const point = path.getPointAtLength((i / SAMPLES) * length);
      xs[i] = point.x;
      ys[i] = point.y;
    }
    const angles = new Float32Array(SAMPLES + 1);
    for (let i = 0; i <= SAMPLES; i += 1) {
      const j = Math.min(i + 2, SAMPLES);
      const k = j === i ? i - 1 : i;
      angles[i] = Math.atan2(ys[j] - ys[k], xs[j] - xs[k]) * (180 / Math.PI);
    }

    /* Where each stop falls along the road, so the courier can light them up. */
    const stopAt = ROUTES.map((route) => {
      let best = 0;
      let bestDistance = Infinity;
      for (let i = 0; i <= SAMPLES; i += 1) {
        const distance = Math.hypot(xs[i] - route.x, ys[i] - route.y);
        if (distance < bestDistance) { bestDistance = distance; best = i / SAMPLES; }
      }
      return best;
    });

    /* Board size in px, refreshed on resize — keeps the frame loop free of layout reads. */
    let scale = board.clientWidth / W;
    const resize = new ResizeObserver(() => { scale = board.clientWidth / W; });
    resize.observe(board);

    let frame = 0;
    let running = false;
    let elapsed = 0;
    let last: number | null = null;
    const lit = ROUTES.map(() => false);
    const loop = (time: number) => {
      if (last !== null) elapsed += Math.min(time - last, 50);
      last = time;
      const progress = (elapsed % 11000) / 11000;
      const i = Math.round(progress * SAMPLES);
      /* The board is aspect-locked, so SVG-space angles equal screen angles. */
      courier.style.transform = `translate3d(${(xs[i] * scale).toFixed(1)}px,${(ys[i] * scale).toFixed(1)}px,0) translate(-50%,-50%) rotate(${angles[i].toFixed(1)}deg)`;
      stops.forEach((stop, index) => {
        const on = Math.abs(progress - stopAt[index]) < 0.035;
        if (on !== lit[index]) { lit[index] = on; stop.classList.toggle('journey-stop--lit', on); }
      });
      frame = requestAnimationFrame(loop);
    };

    /* Only animate while the board is on screen — no work when scrolled away. */
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !running) {
        board.classList.add('journey-board--active');
        running = true;
        last = null;
        frame = requestAnimationFrame(loop);
      } else if (!entry.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(frame);
      }
    }, { threshold: 0 });
    observer.observe(board);

    return () => { observer.disconnect(); resize.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  /* Gentle 3D tilt that follows the pointer. */
  const tilt = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${8 - y * 6}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${x * 6}deg`);
  };
  const untilt = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.removeProperty('--tilt-x');
    event.currentTarget.style.removeProperty('--tilt-y');
  };

  return (
    <section className="section section--route">
      <div className="container">
        <div className="section-head reveal">
          <span className="eyebrow">Explore INPL</span>
          <h2>Five ways into the practice.</h2>
          <p className="lede">Each nav section has its own page — open the one that matches your question.</p>
        </div>

        <div className="journey-viewport" role="region" aria-label="Five routes through the INPL practice" tabIndex={0}>
          <div className="journey-stage" onPointerMove={tilt} onPointerLeave={untilt}>
            <div className="journey-board" ref={boardRef}>
              <div className="journey-sun" aria-hidden="true" />
              <svg className="journey-landscape" viewBox={`0 0 ${W} ${H}`} aria-hidden="true">
                <defs>
                  <linearGradient id="journeyAsphalt" x1="0" x2="1" y1="0" y2="0">
                    <stop offset="0" stopColor="#0b3134" />
                    <stop offset=".5" stopColor="#134649" />
                    <stop offset="1" stopColor="#0b3134" />
                  </linearGradient>
                </defs>
                <path className="journey-hill journey-hill--back" d="M0 300 C200 250 330 330 520 300 S860 230 1200 270 V520 H0Z" />
                <path className="journey-hill journey-hill--front" d="M0 430 C220 380 420 460 640 420 S980 370 1200 410 V520 H0Z" />
                <path className="journey-road-shadow" d={ROAD} />
                <path className="journey-road-edge" d={ROAD} />
                <path className="journey-road-base" d={ROAD} />
                <path className="journey-road-center" d={ROAD} />
                <path className="journey-road-glow" d={ROAD} pathLength={1} />
              </svg>

              <div className="journey-courier" aria-hidden="true">
                {/* Top-down vehicle; faces +x and is rotated to the road's heading. */}
                <svg viewBox="0 0 60 32">
                  <rect x="2" y="3" width="56" height="26" rx="9" fill="#d1663a" />
                  <rect x="36" y="6" width="14" height="20" rx="4" fill="#0d3436" opacity=".85" />
                  <rect x="10" y="7" width="20" height="18" rx="4" fill="#fff4e4" opacity=".9" />
                  <rect x="52" y="6" width="5" height="5" rx="2" fill="#fff3c4" />
                  <rect x="52" y="21" width="5" height="5" rx="2" fill="#fff3c4" />
                  <rect x="3" y="7" width="3" height="5" rx="1.5" fill="#8d2c12" />
                  <rect x="3" y="20" width="3" height="5" rx="1.5" fill="#8d2c12" />
                </svg>
                <span className="journey-courier__beam" />
              </div>

              {ROUTES.map((route, index) => (
                <Link
                  className={`journey-stop journey-stop--${route.side}`}
                  to={route.to}
                  key={route.num}
                  style={{ left: pct(route.x, W), top: pct(route.y, H), animationDelay: `${0.25 + index * 0.18}s` }}
                >
                  <span className="journey-stop-marker"><span>{route.num}</span></span>
                  <span className="journey-stop-copy">
                    <span className="journey-stop-kicker">Route {route.num}</span>
                    <strong>{route.title}</strong>
                    <span className="journey-stop-note">{route.note}</span>
                    <span className="journey-stop-action">Explore <ArrowRight /></span>
                  </span>
                </Link>
              ))}

              <p className="journey-caption"><span /> Choose a route. Follow the work from question to impact.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
