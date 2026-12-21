import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';

type TiltStyle = CSSProperties & Record<'--rx' | '--ry', string>;

const NODES = [
  { label: 'Policy', className: 'policy-orbit__node policy-orbit__node--policy' },
  { label: 'Politics', className: 'policy-orbit__node policy-orbit__node--politics' },
  { label: 'Delivery', className: 'policy-orbit__node policy-orbit__node--delivery' },
  { label: 'Impact', className: 'policy-orbit__node policy-orbit__node--impact' },
];

/** An accessible CSS 3D scene that responds to pointer movement. */
export default function PolicyOrbit() {
  const scene = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState<TiltStyle>({ '--rx': '-5deg', '--ry': '8deg' });

  const move = (event: PointerEvent<HTMLDivElement>) => {
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    setTilt({ '--rx': `${-8 - y * 12}deg`, '--ry': `${8 + x * 16}deg` });
  };

  const reset = () => setTilt({ '--rx': '-5deg', '--ry': '8deg' });

  return (
    <div
      className="policy-orbit"
      ref={scene}
      style={tilt}
      onPointerMove={move}
      onPointerLeave={reset}
      aria-label="Interactive model showing policy, politics and delivery connecting to public impact"
      role="img"
    >
      <div className="policy-orbit__glow" />
      <div className="policy-orbit__world">
        <div className="policy-orbit__ring policy-orbit__ring--one" />
        <div className="policy-orbit__ring policy-orbit__ring--two" />
        <div className="policy-orbit__grid" />
        <div className="policy-orbit__core"><span>Public<br />impact</span></div>
        {NODES.map((node) => <span className={node.className} key={node.label}>{node.label}</span>)}
        <span className="policy-orbit__axis policy-orbit__axis--x" />
        <span className="policy-orbit__axis policy-orbit__axis--y" />
      </div>
      <p className="policy-orbit__hint"><i />Move to explore the system</p>
    </div>
  );
}
