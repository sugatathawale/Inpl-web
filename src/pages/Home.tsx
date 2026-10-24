import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { capabilities, photoGallery } from '../data/content';

const RIBBON = [
  'Co-create', 'Execute', 'Amplify',
  'From voice to decision', 'From policy to delivery', 'From delivery to impact',
];

const GATES = [
  { to: '/about', num: '01', title: 'About', body: 'Why INPL exists, who we are, belief, experience and founders.' },
  { to: '/what-we-do', num: '02', title: 'What We Do', body: 'Six capabilities and the Problem Ownership Model.' },
  { to: '/how-we-work', num: '03', title: 'How We Work', body: 'Six stages, engagement models, and what a client receives.' },
  { to: '/political', num: '04', title: 'Political Strategy', body: 'Leadership, intelligence, constituency and campaign systems.' },
  { to: '/insights', num: '05', title: 'Insights & Work', body: 'Selected strategic work, field stories and perspectives.' },
];

const PREVIEW = photoGallery.filter((_, i) => [0, 4, 5, 11, 20, 23].includes(i));

export default function Home() {
  useReveal();

  return (
    <main>
      <section className="hero hero--bg" id="home">
        <div className="hero-bg" aria-hidden="true">
          <img src="/img/final-banner.png" alt="" />
        </div>
        <div className="container">
          <div className="hero-panel reveal">
            <span className="eyebrow">Policy · Governance · Political Strategy</span>
            <h1>Policy is shaped by politics. Its worth is decided <em>on the ground.</em></h1>
            <p className="hero-lede">
              Public decisions move through voices, competing priorities, institutions, and systems
              before they become outcomes. Impact Niti Policy Lab works across that entire distance —
              helping leaders and institutions understand the problem, shape a workable response,
              deliver it, and measure what changed.
            </p>
            <div className="btn-row">
              <Link className="btn btn-primary" to="/how-we-work">See how we work <ArrowRight /></Link>
              <Link className="btn btn-ghost" to="/gallery">See our work</Link>
            </div>
          </div>
        </div>
      </section>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...RIBBON, ...RIBBON].map((t, i) => (
            <span className="ribbon-item" key={i}>{t}</span>
          ))}
        </div>
      </div>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">From the field</span>
            <h2>Where the work actually happens.</h2>
            <p className="lede">
              A glimpse of field visits, workshops and public sessions — browse the full gallery for more.
            </p>
          </div>
          <div className="photo-strip">
            {PREVIEW.map((p) => (
              <Link className="photo-strip-item reveal" to="/gallery" key={p.src}>
                <img src={p.src} alt={p.alt} loading="lazy" />
                <span>{p.label}</span>
              </Link>
            ))}
          </div>
          <div className="btn-row reveal" style={{ marginTop: 28 }}>
            <Link className="btn btn-ghost" to="/gallery">Open the gallery <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Explore INPL</span>
            <h2>Five ways into the practice.</h2>
            <p className="lede">Each nav section has its own page — open the one that matches your question.</p>
          </div>
          <div className="gate-grid">
            {GATES.map((g) => (
              <Link className="gate-card reveal" to={g.to} key={g.to}>
                <span className="card-num">{g.num}</span>
                <h3>{g.title}</h3>
                <p>{g.body}</p>
                <span className="gate-go">Open <ArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Capabilities</span>
            <h2>Six capabilities. One connected delivery chain.</h2>
          </div>
          <div className="cap-list">
            {capabilities.map((c) => (
              <Link className="cap-row reveal" to={`/what-we-do#${c.id}`} key={c.id}>
                <span className="n">{c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.produces}</p>
                <span className="go" aria-hidden="true"><ArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Let’s start with one question.</h2>
              <p>
                What public problem are you trying to solve — and where does it currently get stuck?
              </p>
            </div>
            <Link className="btn btn-ember" to="/contact">Start a conversation <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
