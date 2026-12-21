import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Line } from '@react-three/drei';
import * as THREE from 'three';
import type { Line2, LineSegments2 } from 'three-stdlib';
import { feature } from 'topojson-client';
import type { GeometryCollection, Topology } from 'topojson-specification';
import { geoEquirectangular, geoPath } from 'd3-geo';
import type { Feature, FeatureCollection } from 'geojson';
import countries from 'world-atlas/countries-110m.json';

/* Brand palette, mirrored from styles.css. */
const EMBER = '#d1663a';
const GOLD = '#e2bd6e';
const RADIUS = 1.6;
const INDIA_ID = '356';

/* Home base and the places its work reaches. */
const MUMBAI = { lat: 19.08, lon: 72.88 };
const CITIES = [
  { lat: 28.61, lon: 77.21 }, // Delhi
  { lat: 12.97, lon: 77.59 }, // Bengaluru
  { lat: 22.57, lon: 88.36 }, // Kolkata
  { lat: 26.14, lon: 91.74 }, // Guwahati
  { lat: 26.85, lon: 80.95 }, // Lucknow
  { lat: 13.08, lon: 80.27 }, // Chennai
];

/** Lat/lon → a point on three.js' SphereGeometry, which maps u=0 to −180° at −x. */
function toVector(lat: number, lon: number, radius = RADIUS) {
  const phi = ((lon + 180) * Math.PI) / 180;
  const theta = ((90 - lat) * Math.PI) / 180;
  return new THREE.Vector3(-radius * Math.cos(phi) * Math.sin(theta), radius * Math.cos(theta), radius * Math.sin(phi) * Math.sin(theta));
}

/**
 * Paints a halftone "dot-matrix" Earth onto a canvas once, then hands it to the GPU
 * as a texture. One draw call at runtime, so it costs almost nothing per frame.
 */
function useEarthTexture() {
  return useMemo(() => {
    const topology = countries as unknown as Topology<{ countries: GeometryCollection }>;
    const all = feature(topology, topology.objects.countries) as FeatureCollection;
    const india = all.features.find((f) => String(f.id) === INDIA_ID) as Feature;

    const width = 2048;
    const height = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d')!;

    const ocean = ctx.createLinearGradient(0, 0, 0, height);
    ocean.addColorStop(0, '#0a2c2f');
    ocean.addColorStop(0.5, '#0f3d40');
    ocean.addColorStop(1, '#0a2c2f');
    ctx.fillStyle = ocean;
    ctx.fillRect(0, 0, width, height);

    /* Faint graticule. */
    ctx.strokeStyle = 'rgba(226,189,110,.08)';
    ctx.lineWidth = 1;
    for (let lon = 0; lon <= 360; lon += 15) {
      const x = (lon / 360) * width;
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let lat = 0; lat <= 180; lat += 15) {
      const y = (lat / 180) * height;
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    /* Rasterise land (green) and India (red) once into a small mask, then sample pixels.
       Far faster than point-in-polygon tests per dot. */
    const mw = 720;
    const mh = 360;
    const mask = document.createElement('canvas');
    mask.width = mw;
    mask.height = mh;
    const mctx = mask.getContext('2d', { willReadFrequently: true })!;
    const projection = geoEquirectangular().scale(mw / (2 * Math.PI)).translate([mw / 2, mh / 2]);
    const path = geoPath(projection, mctx);
    mctx.fillStyle = '#00ff00';
    mctx.beginPath(); path(all); mctx.fill();
    mctx.fillStyle = '#ff0000';
    mctx.beginPath(); path(india); mctx.fill();
    const pixels = mctx.getImageData(0, 0, mw, mh).data;
    const sample = (lon: number, lat: number) => {
      const px = Math.min(mw - 1, Math.floor(((lon + 180) / 360) * mw));
      const py = Math.min(mh - 1, Math.floor(((90 - lat) / 180) * mh));
      const o = (py * mw + px) * 4;
      return { land: pixels[o] > 128 || pixels[o + 1] > 128, india: pixels[o] > 128 };
    };

    /* Halftone land: dots spaced evenly on the sphere, not on the flat map. */
    const step = 1.6;
    for (let lat = -84; lat <= 84; lat += step) {
      const lonStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.2);
      for (let lon = -180; lon < 180; lon += lonStep) {
        const { land, india: inIndia } = sample(lon, lat);
        if (!land) continue;
        const x = ((lon + 180) / 360) * width;
        const y = ((90 - lat) / 180) * height;
        ctx.fillStyle = inIndia ? EMBER : 'rgba(226,189,110,.85)';
        ctx.beginPath();
        ctx.arc(x, y, inIndia ? 3.4 : 2.6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  }, []);
}

/* The four labels and the places on the globe their connector lines grow from. */
const CHIPS = [
  { key: 'policy', label: 'Policy', lat: 23.02, lon: 72.57, side: 'left' },     // Ahmedabad
  { key: 'politics', label: 'Politics', lat: 28.61, lon: 77.21, side: 'right' }, // Delhi
  { key: 'delivery', label: 'Delivery', lat: 22.57, lon: 88.36, side: 'right' }, // Kolkata
  { key: 'impact', label: 'Impact', lat: 12.97, lon: 77.59, side: 'left' },     // Bengaluru
] as const;

type ConnectorRefs = {
  wrapper: RefObject<HTMLDivElement | null>;
  chips: RefObject<(HTMLSpanElement | null)[]>;
  lines: RefObject<(SVGPathElement | null)[]>;
  flows: RefObject<(SVGPathElement | null)[]>;
  heads: RefObject<(SVGCircleElement | null)[]>;
  tails: RefObject<(SVGCircleElement | null)[]>;
};

/**
 * Projects each 3D anchor to screen space every frame and bends an SVG cable from
 * it to its label. Writes straight to the DOM — no React state, no re-renders.
 */
function Connectors({ anchors, refs }: { anchors: RefObject<(THREE.Object3D | null)[]>; refs: ConnectorRefs }) {
  const { camera, size } = useThree();
  const world = useMemo(() => new THREE.Vector3(), []);
  const toCamera = useMemo(() => new THREE.Vector3(), []);
  /* Chip resting positions, measured once per resize (offsets ignore transforms). */
  const rest = useRef<{ x: number; y: number }[]>([]);

  useEffect(() => {
    rest.current = CHIPS.map((chip, i) => {
      const el = refs.chips.current[i];
      if (!el) return { x: 0, y: 0 };
      const x = chip.side === 'left' ? el.offsetLeft + el.offsetWidth - 6 : el.offsetLeft + 6;
      return { x, y: el.offsetTop + el.offsetHeight / 2 };
    });
  }, [size.width, size.height, refs.chips]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    CHIPS.forEach((_, i) => {
      const anchor = anchors.current[i];
      const chip = refs.chips.current[i];
      const end = rest.current[i];
      if (!anchor || !chip || !end) return;

      /* Labels bob gently; the cable end follows them exactly. */
      const bob = Math.sin(t * 1.1 + i * 1.7) * 6;
      chip.style.transform = `translate3d(0,${bob.toFixed(2)}px,0)`;

      anchor.getWorldPosition(world);
      const facing = toCamera.copy(camera.position).sub(world).normalize().dot(world.clone().normalize());
      world.project(camera);
      const ax = ((world.x + 1) / 2) * size.width;
      const ay = ((1 - world.y) / 2) * size.height;
      const ex = end.x;
      const ey = end.y + bob;

      /* Lift the cable off the surface first, then sweep across to the label. */
      const dx = ex - ax;
      const d = `M${ax.toFixed(1)},${ay.toFixed(1)} C${(ax + dx * 0.15).toFixed(1)},${(ay - 40).toFixed(1)} ${(ex - dx * 0.35).toFixed(1)},${ey.toFixed(1)} ${ex.toFixed(1)},${ey.toFixed(1)}`;
      const opacity = facing > 0.15 ? '1' : '0';
      refs.lines.current[i]?.setAttribute('d', d);
      refs.flows.current[i]?.setAttribute('d', d);
      refs.lines.current[i]?.setAttribute('opacity', opacity);
      refs.flows.current[i]?.setAttribute('opacity', opacity);
      const head = refs.heads.current[i];
      if (head) { head.setAttribute('cx', ax.toFixed(1)); head.setAttribute('cy', ay.toFixed(1)); head.setAttribute('opacity', opacity); }
      const tail = refs.tails.current[i];
      if (tail) { tail.setAttribute('cx', ex.toFixed(1)); tail.setAttribute('cy', ey.toFixed(1)); }
    });
  });

  return null;
}

/** Arcs from Mumbai to cities across India, with light pulses travelling along them. */
function Arcs() {
  const arcs = useMemo(() => CITIES.map((city) => {
    const start = toVector(MUMBAI.lat, MUMBAI.lon);
    const end = toVector(city.lat, city.lon);
    const mid = start.clone().add(end).multiplyScalar(0.5).normalize().multiplyScalar(RADIUS + start.distanceTo(end) * 0.55);
    return new THREE.QuadraticBezierCurve3(start, mid, end).getPoints(40);
  }), []);
  const lines = useRef<(Line2 | LineSegments2 | null)[]>([]);

  useFrame((_, delta) => {
    lines.current.forEach((line) => {
      if (line) line.material.dashOffset -= delta * 0.5;
    });
  });

  return (
    <>
      {arcs.map((points, i) => (
        <Line key={i} points={points} color={GOLD} lineWidth={1.2} transparent opacity={0.35} />
      ))}
      {arcs.map((points, i) => (
        <Line
          key={`pulse-${i}`}
          ref={(el) => { lines.current[i] = el; }}
          points={points}
          color={EMBER}
          lineWidth={2.4}
          dashed
          dashSize={0.12}
          gapSize={0.9}
          dashOffset={i * 0.17}
        />
      ))}
    </>
  );
}

/* Maharashtra districts that light up one by one as the camera dives in. */
const DISTRICTS = [
  { lat: 18.52, lon: 73.86 }, // Pune
  { lat: 21.15, lon: 79.09 }, // Nagpur
  { lat: 20.0, lon: 73.79 }, // Nashik
  { lat: 19.88, lon: 75.34 }, // Chh. Sambhajinagar
  { lat: 16.7, lon: 74.24 }, // Kolhapur
  { lat: 20.93, lon: 77.75 }, // Amravati
  { lat: 17.68, lon: 75.91 }, // Solapur
  { lat: 19.15, lon: 77.3 }, // Nanded
];

/* 0 at the top of the page → 1 once the hero has scrolled away. Written by a scroll listener. */
const tour = { p: 0 };

/** Pulsing beacon on the surface. `revealAt` hides it until the scroll tour reaches that point. */
function Beacon({ lat, lon, delay = 0, size = 1, anchorRef, revealAt }: { lat: number; lon: number; delay?: number; size?: number; anchorRef?: (el: THREE.Object3D | null) => void; revealAt?: number }) {
  const group = useRef<THREE.Group>(null);
  const ring = useRef<THREE.Mesh>(null);
  const position = useMemo(() => toVector(lat, lon, RADIUS + 0.005), [lat, lon]);
  const quaternion = useMemo(() => new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), position.clone().normalize()), [position]);

  useFrame(({ clock }) => {
    if (!ring.current) return;
    const t = ((clock.elapsedTime + delay) % 1.8) / 1.8;
    ring.current.scale.setScalar(1 + t * 2.6);
    (ring.current.material as THREE.MeshBasicMaterial).opacity = 0.9 * (1 - t);
    if (revealAt !== undefined && group.current) {
      const k = THREE.MathUtils.clamp((tour.p - revealAt) / 0.08, 0, 1);
      group.current.scale.setScalar(size * (k < 1 ? k * (1 + Math.sin(k * Math.PI) * 0.6) : 1));
      group.current.visible = k > 0;
    }
  });

  return (
    <group
      position={position}
      quaternion={quaternion}
      scale={revealAt !== undefined ? 0 : size}
      ref={(el) => { group.current = el; anchorRef?.(el); }}
    >
      <mesh>
        <circleGeometry args={[0.035, 24]} />
        <meshBasicMaterial color="#fff4e0" />
      </mesh>
      <mesh ref={ring}>
        <ringGeometry args={[0.04, 0.055, 32]} />
        <meshBasicMaterial color={EMBER} transparent side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

/* Rotation that puts India front-and-centre (see toVector for the maths). */
const INDIA_YAW = Math.PI / 2 - ((78 + 180) * Math.PI) / 180;
const INDIA_PITCH = (20 * Math.PI) / 180;
/* Extra turn from India's centre (78°E, 20°N) to Maharashtra (~76°E, 19°N) for the dive. */
const MAHA_YAW = (2 * Math.PI) / 180;
const MAHA_PITCH = (-1 * Math.PI) / 180;

function Earth({ refs }: { refs: ConnectorRefs }) {
  const texture = useEarthTexture();
  const anchors = useRef<(THREE.Object3D | null)[]>([]);
  const spin = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer, camera }, delta) => {
    if (!spin.current || !tilt.current) return;
    /* Gentle sway around India, steered by the pointer. */
    /* Kept small (~±20°) so India — and the label cables rooted in it — always face the viewer. */
    /* As the hero scrolls away, the sway calms and the camera dives toward Maharashtra. */
    const p = tour.p;
    const calm = 1 - p;
    const sway = Math.sin(clock.elapsedTime * 0.25) * 0.14 * calm;
    const px = THREE.MathUtils.clamp(pointer.x, -1, 1) * calm;
    const py = THREE.MathUtils.clamp(pointer.y, -1, 1) * calm;
    spin.current.rotation.y = THREE.MathUtils.damp(spin.current.rotation.y, INDIA_YAW + sway + px * 0.22 + p * MAHA_YAW, 3.5, delta);
    tilt.current.rotation.x = THREE.MathUtils.damp(tilt.current.rotation.x, INDIA_PITCH - py * 0.12 + p * MAHA_PITCH, 3.5, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, 5.4 - p * 2, 4, delta);
  });

  return (
    <group ref={tilt} rotation={[INDIA_PITCH, 0, 0]}>
      <group ref={spin} rotation={[0, INDIA_YAW, 0]}>
        <mesh>
          <sphereGeometry args={[RADIUS, 56, 56]} />
          <meshStandardMaterial map={texture} roughness={0.85} metalness={0.1} emissive="#0d3436" emissiveIntensity={0.35} />
        </mesh>
        <Arcs />
        <Beacon lat={MUMBAI.lat} lon={MUMBAI.lon} size={1.3} />
        {CHIPS.map((chip, i) => (
          <Beacon key={chip.key} lat={chip.lat} lon={chip.lon} delay={i * 0.45} size={0.8} anchorRef={(el) => { anchors.current[i] = el; }} />
        ))}
        {DISTRICTS.map((d, i) => (
          <Beacon key={`d-${i}`} lat={d.lat} lon={d.lon} delay={i * 0.3} size={0.55} revealAt={0.25 + i * 0.07} />
        ))}
      </group>
      <Connectors anchors={anchors} refs={refs} />
    </group>
  );
}

/**
 * Drives rendering at ~60fps max. On 120Hz displays the default loop renders twice as
 * often for no visible gain, which is a big part of the page feeling heavy.
 */
function FrameCap({ active }: { active: boolean }) {
  const invalidate = useThree((state) => state.invalidate);
  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      frame = requestAnimationFrame(tick);
      if (time - last < 15) return;
      last = time;
      invalidate();
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, invalidate]);
  return null;
}

export default function HeroScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const chips = useRef<(HTMLSpanElement | null)[]>([]);
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const flows = useRef<(SVGPathElement | null)[]>([]);
  const heads = useRef<(SVGCircleElement | null)[]>([]);
  const tails = useRef<(SVGCircleElement | null)[]>([]);
  const refs = useMemo<ConnectorRefs>(() => ({ wrapper, chips, lines, flows, heads, tails }), []);

  /* Stop rendering entirely when the hero is scrolled out of view. */
  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    /* Confirm against the real rect — the observer can report a stale "false" on first paint. */
    const check = () => {
      const rect = el.getBoundingClientRect();
      setVisible(rect.bottom > 0 && rect.top < window.innerHeight);
    };
    const observer = new IntersectionObserver(check, { threshold: 0 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  /* Scroll tour: progress through the hero drives the dive into Maharashtra. */
  useEffect(() => {
    const el = wrapper.current;
    const hero = el?.closest<HTMLElement>('.hero');
    if (!el || !hero || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      tour.p = THREE.MathUtils.clamp(window.scrollY / (hero.offsetHeight * 0.75), 0, 1);
      el.style.setProperty('--tour', tour.p.toFixed(3));
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(frame); tour.p = 0; };
  }, []);

  return (
    <div className="hero-scene" ref={wrapper} role="img" aria-label="Interactive globe centred on India, with routes from Maharashtra reaching cities across the country">
      <Canvas
        frameloop="demand"
        camera={{ position: [0, 0, 5.4], fov: 40 }}
        dpr={[1, 1.25]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance', stencil: false }}
      >
        <FrameCap active={visible} />
        <ambientLight intensity={0.9} />
        <directionalLight position={[-3, 2.5, 4]} intensity={2.2} color="#fff4e0" />
        <directionalLight position={[4, -2, -2]} intensity={0.6} color={EMBER} />
        <Earth refs={refs} />
      </Canvas>

      {/* Cables from the globe to each label, redrawn per frame by <Connectors>. */}
      <svg className="hero-cables" aria-hidden="true">
        {CHIPS.map((chip, i) => (
          <g key={chip.key} className={`hero-cable hero-cable--${chip.key}`}>
            <path className="hero-cable__line" ref={(el) => { lines.current[i] = el; }} />
            <path className="hero-cable__flow" ref={(el) => { flows.current[i] = el; }} style={{ animationDelay: `${i * -0.6}s` }} />
            <circle className="hero-cable__head" r="3.5" ref={(el) => { heads.current[i] = el; }} />
            <circle className="hero-cable__tail" r="4" ref={(el) => { tails.current[i] = el; }} />
          </g>
        ))}
      </svg>

      {/* Plain DOM labels: crisp, cheap, and guaranteed to stay inside the frame. */}
      {CHIPS.map((chip, i) => (
        <span key={chip.key} className={`hero-chip hero-chip--${chip.key}`} ref={(el) => { chips.current[i] = el; }}>{chip.label}</span>
      ))}
      <span className="hero-scene__badge"><i />Rooted in Maharashtra · Working across India</span>
    </div>
  );
}
