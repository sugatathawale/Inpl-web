import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { steps, models, clientReceives, photoGallery } from '../data/content';

const STANDARD = [
  ['01', 'Identify', 'Who is eligible? Map households and stakeholders against the actual criteria.'],
  ['02', 'Enable', 'Can people enrol and access the system? Reduce documentation and access barriers.'],
  ['03', 'Deliver', 'Did the intended benefit reach the intended person?'],
  ['04', 'Verify', 'Can delivery be evidenced through a credible trail?'],
  ['05', 'Attribute', 'Does the citizen understand what they received, from which scheme, and why?'],
];

const CLIENTS = [
  {
    num: '01 · Public systems',
    title: 'Government departments & public agencies',
    body: 'For policy design, delivery improvement, institutional architecture, field intelligence and programme monitoring.',
    tags: ['Departments', 'Missions', 'Scheme teams'],
  },
  {
    num: '02 · Leadership',
    title: 'Public leadership',
    body: 'For structured intelligence, policy options, public communication, issue understanding and strategic decision support.',
    tags: ['Leadership offices', 'Public representatives'],
  },
  {
    num: '03 · Partners',
    title: 'Mission-led organisations & knowledge partners',
    body: 'For research, programme architecture, community engagement, implementation partnerships and evidence-led communication.',
    tags: ['Foundations', 'Implementation partners'],
  },
];

const HOW_PHOTOS = photoGallery.filter((_, i) => [0, 4, 5, 11, 20, 23, 1, 6].includes(i));
const HEAD_IMG = photoGallery[5]?.src ?? '/img/gallery/field-10.jpg';

export default function HowWeWork() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container page-head-grid">
          <div>
            <div className="crumb"><Link to="/">Home</Link><i>/</i>How We Work</div>
            <span className="eyebrow">How we work</span>
            <h1>A project has a beginning, a system, and a feedback loop.</h1>
            <p className="lede">
              We don&apos;t treat research, policy design, and implementation as separate departments.
              Each stage produces an output that becomes the input for the next.
            </p>
          </div>
          <figure className="page-head-photo reveal">
            <img src={HEAD_IMG} alt="INPL engagement session with data and delivery focus" />
            <figcaption>Six stages — from diagnosis to artefacts you can hold</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="stages">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">01 · Six stages</span>
            <h2>Six stages. Six things you can hold.</h2>
            <p className="lede">
              Every stage ends in an artefact. You are never asked to pay for a phase whose output
              you cannot inspect.
            </p>
          </div>
          <div className="steps">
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
      </section>

      <section className="section section--paper" id="gallery">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">In the field</span>
            <h2>What the stages look like on the ground.</h2>
            <p className="lede">
              Workshops, field visits and public sessions — the rooms and places where diagnosis,
              co-creation and delivery actually happen.
            </p>
          </div>
          <div className="photo-masonry photo-masonry--tight">
            {HOW_PHOTOS.map((p) => (
              <Link
                className={`photo-tile reveal${p.tall ? ' tall' : ''}`}
                to="/gallery"
                key={p.src}
              >
                <img src={p.src} alt={p.alt} loading="lazy" />
                <span className="photo-meta">
                  <span className="photo-label">{p.label}</span>
                  <span className="photo-cap">{p.caption}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="btn-row reveal" style={{ marginTop: 28 }}>
            <Link className="btn btn-ghost" to="/gallery">Open the full gallery <ArrowRight /></Link>
          </div>
        </div>
      </section>

      <section className="section" id="engagement">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">02 · Engagement models</span>
            <h2>Four ways to bring INPL in.</h2>
            <p className="lede">
              Engagement can begin with a tightly defined problem or span the full policy-to-impact
              chain. Choose the depth of partnership.
            </p>
          </div>
          <div className="model-grid">
            {models.map((m) => (
              <article className="model reveal" key={m.num}>
                <span className="card-num">{m.num}</span>
                <h3>{m.title}</h3>
                <p>{m.desc}</p>
                <ul>{m.items.map((i) => <li key={i}>{i}</li>)}</ul>
                <div className="model-out"><span>Output</span>{m.output}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" id="client-receives">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">03 · What a client receives</span>
            <h2>From conversation to something the institution can use.</h2>
            <p className="lede">
              INPL&apos;s work is designed to leave behind usable artefacts, operating clarity and evidence —
              not simply a presentation that looks complete.
            </p>
          </div>
          {clientReceives.map((l) => (
            <div className="layer reveal" key={l.layer}>
              <div className="layer-head">
                <span className="tagx">{l.layer}</span>
                <h3>{l.heading}</h3>
                <p>{l.intro}</p>
              </div>
              <div className="layer-items">
                {l.items.map((it) => (
                  <div className="layer-item" key={it.num}>
                    <span className="n">{it.num}</span>
                    <h4>{it.name}</h4>
                    <p>{it.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section section--ink" id="standard">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">04 · The INPL standard</span>
            <h2>We measure receipt, not sanction.</h2>
            <p className="lede">Approval is not delivery. Delivery is not awareness. Awareness is not impact.</p>
          </div>
          <div className="grid grid-5">
            {STANDARD.map(([n, title, body]) => (
              <article className="card on-ink reveal" key={n}>
                <span className="card-num">{n}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="clients">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">05 · Who we work with</span>
            <h2>Built for institutions that have to make public decisions work.</h2>
          </div>
          <div className="grid grid-3">
            {CLIENTS.map((c) => (
              <article className="card reveal" key={c.num}>
                <span className="card-num">{c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
                <div className="tags">
                  {c.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Ready to discuss an engagement?</h2>
              <p>Tell us where the work is stuck — policy, delivery, access, communication or measurement.</p>
            </div>
            <Link className="btn btn-ember" to="/contact">Start a conversation <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
