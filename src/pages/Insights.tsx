import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { selectedWork, perspectives, photoGallery } from '../data/content';

const PREVIEW = photoGallery.filter((_, i) => [0, 4, 5, 11, 17, 20, 23, 1].includes(i));

export default function Insights() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link><i>/</i>Insights &amp; Work</div>
          <span className="eyebrow">Insights &amp; work</span>
          <h1>Ideas built to move from a blank page to an executable proposition.</h1>
          <p className="lede">
            Selected strategic work, field stories, and perspectives from the distance between
            policy and people.
          </p>
        </div>
      </section>

      <section className="section section--paper section--tight">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Field stories</span>
            <h2>Photographs from the practice.</h2>
          </div>
          <div className="photo-strip photo-strip--4">
            {PREVIEW.map((p) => (
              <Link className="photo-strip-item reveal" to="/gallery" key={p.src}>
                <img src={p.src} alt={p.alt} loading="lazy" />
                <span>{p.label}</span>
              </Link>
            ))}
          </div>
          <div className="btn-row reveal" style={{ marginTop: 24 }}>
            <Link className="btn btn-ghost" to="/gallery">Browse full gallery <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="section" id="work">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">01 · Selected strategic work</span>
            <h2>Ideas built to move from a blank page to an executable proposition.</h2>
            <p className="lede">
              We are deliberately precise about status: a proposal is presented as a proposal,
              not as an implemented programme.
            </p>
          </div>
          <div className="work-grid">
            {selectedWork.map((w) => (
              <article className="work-card reveal" key={w.title}>
                {w.cover.type === 'img' ? (
                  <div className="work-cover">
                    <img src={w.cover.src} alt={w.title} loading="lazy" />
                  </div>
                ) : (
                  <div className={`work-cover ${w.cover.variant}`}>
                    <span className="work-cover-glyph">{w.title}</span>
                  </div>
                )}
                <div className="work-body">
                  <span className="work-kicker">{w.kicker}</span>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                  <span className="status-chip">{w.status}</span>
                </div>
              </article>
            ))}
          </div>
          <div className="btn-row reveal" style={{ marginTop: 32 }}>
            <Link className="btn btn-ghost" to="/gallery">View field stories &amp; gallery <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="perspectives">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">02 · INPL Perspectives</span>
            <h2>Ideas from the distance between policy and people.</h2>
            <p className="lede">
              How INPL thinks — through field notes, policy briefs, governance observations and
              practical analysis.
            </p>
          </div>

          {perspectives.filter((p) => p.featured).map((p) => (
            <article className="persp-featured reveal" key={p.title}>
              <div>
                <span className="eyebrow">{p.kind}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
              <Link className="btn btn-primary" to="/contact">Read perspective <ArrowRight /></Link>
            </article>
          ))}

          <div className="persp-grid">
            {perspectives.filter((p) => !p.featured).map((p) => (
              <article className="persp reveal" key={p.title}>
                <span className="work-kicker">{p.kind}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>See the environments behind the work.</h2>
              <p>Field stories, community conversations, delivery moments and strategic concepts.</p>
            </div>
            <Link className="btn btn-ember" to="/gallery">Open the gallery <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
