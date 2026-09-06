import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { capabilities, selectedWork, founders, foundersSynthesis, experience, perspectives } from '../data/content';

const CHAIN = [
  { n: '01', title: 'Voice', sub: 'What people actually experience', cls: '' },
  { n: '02', title: 'Policy decision', sub: 'Architecture an institution can sanction', cls: 'is-ink' },
  { n: '03', title: 'Field delivery', sub: 'Access, frontline capacity, documentation', cls: 'is-ember' },
  { n: '04', title: 'Impact receipt', sub: 'Verified, attributed, understood', cls: '' },
];

const STATS = [
  ['06', 'Capabilities'],
  ['06', 'Engagement stages'],
  ['07', 'Strategic concepts'],
  ['02', 'Founding lenses'],
];

const STANDARD = [
  ['01', 'Identify', 'Who is eligible? Map households and stakeholders against the actual criteria.'],
  ['02', 'Enable', 'Can people enrol and access the system? Reduce documentation and access barriers.'],
  ['03', 'Deliver & Verify', 'Did the benefit reach the intended person — and can it be evidenced credibly?'],
  ['04', 'Attribute', 'Does the citizen understand what they received, from which scheme and why?'],
];

const RIBBON = [
  'Co-create', 'Execute', 'Amplify',
  'From voice to decision', 'From policy to delivery', 'From delivery to impact',
];

export default function Home() {
  useReveal();

  return (
    <main>
      {/* ---------- HERO ---------- */}
      <section className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="reveal">
              <span className="eyebrow">Policy · Governance · Political Strategy</span>
              <h1>Policy is shaped by politics. Its worth is decided <em>on the ground.</em></h1>
              <p className="hero-lede">
                Public decisions move through voices, competing priorities, institutions and systems
                before they become outcomes. INPL works across that entire distance — helping leaders
                and institutions understand the problem, shape a workable response, deliver it and
                measure what changed.
              </p>
              <div className="btn-row">
                <Link className="btn btn-primary" to="/services">See how we work <ArrowRight /></Link>
                <Link className="btn btn-ghost" to="/gallery">See our work</Link>
              </div>
              <div className="hero-stats">
                {STATS.map(([n, label]) => (
                  <div className="hero-stat" key={label}>
                    <strong>{n}</strong>
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="chain-card">
                <div className="chain-card-head">
                  <strong>The delivery chain</strong>
                  <span className="chain-pill">Connected</span>
                </div>
                {CHAIN.map((s) => (
                  <div className={`chain-step ${s.cls}`} key={s.n}>
                    <span className="chain-dot">{s.n}</span>
                    <span>
                      <b>{s.title}</b>
                      <small>{s.sub}</small>
                    </span>
                  </div>
                ))}
                <p className="chain-foot">A connected delivery chain — not a linear hand-off.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- RIBBON ---------- */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...RIBBON, ...RIBBON].map((t, i) => (
            <span className="ribbon-item" key={i}>{t}</span>
          ))}
        </div>
      </div>

      {/* ---------- THE GAP ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">01 · Why INPL exists</span>
            <h2>We close the distance between the file and the field.</h2>
            <p className="lede">
              A policy can be well-intentioned and still fail. A scheme can be sanctioned and still
              remain inaccessible. The problem is rarely the absence of policy — it is the distance
              between the people who experience the problem and the systems that decide how it
              should be solved.
            </p>
          </div>

          <div className="gap-grid">
            <article className="gap-col reveal">
              <span className="card-num">01</span>
              <h3>Institutional intent</h3>
              <p>Policy goals, budgets, rules and administrative systems. What gets written inside institutions.</p>
            </article>
            <article className="gap-col bridge reveal">
              <span className="card-num">02</span>
              <h3>The missing bridge</h3>
              <p>Evidence, delivery architecture, feedback and communication. The distance we are built to close.</p>
            </article>
            <article className="gap-col reveal">
              <span className="card-num">03</span>
              <h3>Lived reality</h3>
              <p>What citizens understand, access, use and experience. What gets lived in communities.</p>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">02 · Capabilities</span>
            <h2>Six capabilities. One connected delivery chain.</h2>
            <p className="lede">Most clients enter through one practice and stay for two. The chain is the product.</p>
          </div>

          <div className="cap-list">
            {capabilities.map((c) => (
              <Link className="cap-row reveal" to={`/services#${c.id}`} key={c.id}>
                <span className="n">{c.num}</span>
                <h3>{c.title}</h3>
                <p>{c.produces}</p>
                <span className="go" aria-hidden="true"><ArrowRight /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- THE STANDARD ---------- */}
      <section className="section section--ink">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">03 · The INPL standard</span>
            <h2>We measure receipt, not sanction.</h2>
            <p className="lede">Approval is not delivery. Delivery is not awareness. Awareness is not impact.</p>
          </div>
          <div className="grid grid-4">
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

      {/* ---------- SELECTED WORK ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">04 · Selected strategic work</span>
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
            <Link className="btn btn-ghost" to="/gallery">View the full gallery <ArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ---------- FOUNDERS ---------- */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">05 · Founders</span>
            <h2>Two founders. Different journeys. One view of public problems.</h2>
            <p className="lede">
              Two complementary professional lenses shape INPL: public policy and governance on one
              side; electoral systems, field research, political strategy and communication on the
              other. Their combined experience is presented as a portfolio of problem-solving across
              regions, sectors and public contexts.
            </p>
          </div>

          <div className="founder-grid">
            {founders.map((f) => (
              <article className="founder reveal" key={f.name}>
                <div className="founder-top">
                  <span className={`founder-av${f.accent ? ' ember' : ''}`}>{f.initials}</span>
                  <div>
                    <h3>{f.name}</h3>
                    <span className="founder-role">{f.role}</span>
                  </div>
                  <span className="founder-lens">{f.lens}</span>
                </div>

                <p className="founder-bio">{f.bio}</p>

                <div className="tags">
                  {f.tags.map((t) => <span className="tag" key={t}>{t}</span>)}
                </div>

                <p className="founder-q">
                  <em>{f.initials === 'PR' ? 'Prashant' : 'Vishal'} asks</em>
                  “{f.question}”
                </p>
              </article>
            ))}
          </div>

          {/* The two lenses resolve into the firm's own question. */}
          <div className="synthesis reveal">
            <span className="eyebrow">{foundersSynthesis.heading}</span>
            <p className="synthesis-intro">{foundersSynthesis.intro}</p>
            <p className="synthesis-q">
              <span>INPL asks</span>
              {foundersSynthesis.closing}
            </p>
          </div>
        </div>
      </section>

      {/* ---------- EXPERIENCE ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">06 · Experience that informs our practice</span>
            <h2>Experience is useful when it changes how we work.</h2>
            <p className="lede">
              The founders bring experience from government, public-sector advisory, research, media
              and political strategy. These assignments establish the practitioners’ prior
              professional experience and perspective — they are intentionally distinguished from
              INPL’s selected strategic work.
            </p>
          </div>
          <div className="exp-grid">
            {experience.map((e) => (
              <article className="exp reveal" key={e.tag}>
                <span className="exp-tag">{e.tag}</span>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- PERSPECTIVES ---------- */}
      <section className="section section--paper">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">07 · INPL Perspectives</span>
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

      {/* ---------- BELIEF ---------- */}
      <section className="section section--ink">
        <div className="container">
          <div className="belief reveal">
            <span className="eyebrow">Our operating belief</span>
            <blockquote>
              “We believe no gap is permanent — only unclaimed. Every scheme that hasn’t reached
              someone yet, every promise still waiting to be kept, every distance between what was
              decided and what was felt — none of it is a dead end. It’s simply work nobody has finished.”
            </blockquote>
            <cite>Impact Niti Policy Lab</cite>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Let’s start with one question.</h2>
              <p>
                What public problem are you trying to solve — and where does it currently get stuck?
                The policy, the institution, delivery, access, communication or measurement?
              </p>
            </div>
            <Link className="btn btn-ember" to="/contact">Start a conversation <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
