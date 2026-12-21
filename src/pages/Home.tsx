import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, WhatsApp } from '../components/Icons';
import { WHATSAPP_URL } from '../data/contact';
import { useReveal } from '../components/useReveal';
import PracticeRoute from '../components/PracticeRoute';
import CapabilityCards from '../components/fx/CapabilityCards';
import CoverFlow from '../components/fx/CoverFlow';
import MagneticButton from '../components/fx/MagneticButton';
import { capabilities, photoGallery } from '../data/content';
import { introSettled } from '../components/fx/introTiming';

/* Three.js is heavy — load it in its own chunk so the page paints first. While the logo
   intro plays, hold off: building the globe texture + shaders mid-intro made the dots stutter. */
const HeroScene = lazy(() =>
  introSettled.then(() => import('../components/fx/HeroScene')));

const RIBBON = [
  'Co-create', 'Execute', 'Amplify',
  'From voice to decision', 'From policy to delivery', 'From delivery to impact',
];

const PREVIEW = photoGallery.filter((_, i) => [0, 4, 5, 11, 20, 23].includes(i));
export default function Home() {
  useReveal();

  return (
    <main>
      <section className="hero hero--3d" id="home">
        <div className="hero-aurora" aria-hidden="true" data-parallax="-20" />
        <div className="container hero-3d-grid">
          <div className="hero-copy">
            <span className="eyebrow">Policy · Governance · Political Strategy</span>
            <h1 data-split>Policy is shaped by politics. Its worth is decided <em>on the ground.</em></h1>
            <p className="hero-lede reveal">
              Public decisions move through voices, competing priorities, institutions, and systems
              before they become outcomes. Impact Niti Policy Lab works across that entire distance —
              helping leaders and institutions understand the problem, shape a workable response,
              deliver it, and measure what changed.
            </p>
            <div className="btn-row reveal">
              <Link className="btn btn-primary" to="/how-we-work">See how we work <ArrowRight /></Link>
              <Link className="btn btn-ghost" to="/gallery">See our work</Link>
            </div>
          </div>
          <div className="hero-orbit">
            <Suspense fallback={<div className="hero-scene-fallback" aria-hidden="true" />}>
              <HeroScene />
            </Suspense>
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
          <div className="section-head">
            <span className="eyebrow">From the field</span>
            <h2 data-split>Where the work actually happens.</h2>
            <p className="lede reveal">
              A glimpse of field visits, workshops and public sessions — drag, swipe or use the arrows.
            </p>
          </div>
          <CoverFlow photos={PREVIEW} />
        </div>
      </section>

      <PracticeRoute />

      <section className="section section--paper">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Capabilities</span>
            <h2 data-split>Six capabilities. One connected delivery chain.</h2>
            <p className="lede reveal">Cards glide by on their own — hover to pause, click one to flip it over.</p>
          </div>
          <CapabilityCards items={capabilities} />
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2 data-split>Let’s start with one question.</h2>
              <p>
                What public problem are you trying to solve — and where does it currently get stuck?
              </p>
            </div>
            <div className="cta-band__actions">
              <MagneticButton to={WHATSAPP_URL} className="btn-whatsapp">
                <WhatsApp /> Chat on WhatsApp
              </MagneticButton>
              <Link className="cta-band__alt" to="/contact">or start a conversation <ArrowRight /></Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
