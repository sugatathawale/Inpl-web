import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { politicalChapters, politicalModel, groundLoop } from '../data/content';

const LEADERSHIP = [
  { num: '01', title: 'Vision & Leadership Strategy', body: 'Translate a leader’s larger political and public-service vision into clear priorities, issue architecture, stakeholder strategy and an actionable roadmap.' },
  { num: '02', title: 'Constituency Surveys & Profiling', body: 'Build a grounded understanding through quantitative surveys, qualitative research, issue mapping, demographic analysis and structured stakeholder intelligence.' },
  { num: '03', title: 'Last-Mile Political Connectivity', body: 'Systems that take leadership closer to households, communities and local institutions through field teams, public interactions and continuous feedback.' },
  { num: '04', title: 'Political PR & Strategic Communications', body: 'A coherent leadership narrative across media, digital, public communication and issue-based communication — grounded in real work rather than publicity alone.' },
  { num: '05', title: 'Issue, Sentiment & Stakeholder Intelligence', body: 'Track what is changing on the ground: emerging issues, public concerns, influential stakeholders, local narratives and signals that deserve attention.' },
  { num: '06', title: 'Election & Campaign Readiness', body: 'Connect research, organisation, communication, field operations and decision-making into one disciplined campaign architecture.' },
];

const SPECTRUM = [
  'Leadership positioning and strategic advisory',
  'Constituency research and voter/public surveys',
  'Issue mapping and public sentiment analysis',
  'Grassroots and last-mile connectivity systems',
  'Political PR, media and digital communication',
  'Stakeholder and influencer mapping',
  'Field organisation and campaign architecture',
  'Governance-to-public-connect strategy',
];

export default function Political() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link><i>/</i>Political Strategy</div>
          <span className="eyebrow">Political strategy &amp; advisory</span>
          <h1>Strategy for the ground. Perspective for the long term.</h1>
          <p className="lede">
            Political leadership is not built in the final weeks of an election. It is built through a
            continuous understanding of the constituency, the issues people care about, the organisation
            that represents them, and the ability to stay connected to the ground.
          </p>
        </div>
      </section>

      {/* ---------- WHAT WE BELIEVE ---------- */}
      <section className="section" id="chapters">
        <div className="container">
          <div className="pol-belief reveal">
            <span className="kicker">What we believe</span>
            <h3>Politics cannot be understood from a war room alone.</h3>
            <p>
              A constituency is more than electoral numbers. Behind every number are households,
              communities, local institutions, aspirations, grievances and experiences with government.
              A strong political strategy begins by understanding these layers rather than assuming a
              single survey or social-media trend tells the whole story. We combine research with field
              intelligence, political judgement with data, and strategy with execution.
            </p>
            <p className="closer">The campaign may have a beginning and an end. Political leadership does not.</p>
          </div>

          <div className="section-head reveal" id="intelligence">
            <span className="eyebrow">01 · The practice</span>
            <h2>Six chapters across the political cycle.</h2>
            <p className="lede">
              From constituency research and political intelligence to field organisation, last-mile
              connectivity, communication, campaign strategy and long-term advisory.
            </p>
          </div>

          {politicalChapters.map((c) => (
            <article className="chapter reveal" key={c.num}>
              <span className="chapter-num">{c.num}</span>
              <div className="chapter-head">
                <h3>{c.title}</h3>
                <p>{c.intro}</p>
                <div className="chapter-svcs">
                  {c.services.map((s) => (
                    <div className="chapter-svc" key={s.name}>
                      <h4>{s.name}</h4>
                      <p>{s.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- OPERATING MODEL ---------- */}
      <section className="section section--ink">
        <div className="container">
          <div className="section-head center reveal">
            <span className="eyebrow">Our political consulting model</span>
            <h2>Listen → Understand → Strategise → Organise → Communicate → Adapt</h2>
            <p className="lede">
              Political consulting as a continuing capability — not a campaign that appears for a few
              months and disappears after the result.
            </p>
          </div>
          <div className="pol-model">
            {politicalModel.map((m, i) => (
              <article className="pol-step reveal" key={m.step}>
                <i>{String(i + 1).padStart(2, '0')}</i>
                <b>{m.step}</b>
                <span>{m.body}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- LEADERSHIP SERVICES ---------- */}
      <section className="section" id="leadership">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">02 · Political leadership</span>
            <h2>Built for leaders who think beyond the next election.</h2>
            <p className="lede">
              Political leaders need more than campaign execution. They need a partner who can read the
              constituency, strengthen last-mile connectivity, shape communication and build systems that
              keep leadership connected throughout the political cycle.
            </p>
          </div>
          <div className="grid grid-3">
            {LEADERSHIP.map((l) => (
              <article className="card reveal" key={l.num}>
                <span className="card-num">{l.num}</span>
                <h3>{l.title}</h3>
                <p>{l.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- GROUND INTELLIGENCE LOOP ---------- */}
      <section className="section section--paper" id="ground">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">03 · Ground intelligence &amp; connectivity</span>
            <h2>From survey to street: the intelligence loop.</h2>
            <p className="lede">
              Surveys, constituency profiling, field intelligence, digital listening, stakeholder mapping
              and last-mile engagement combined into a continuous decision-support system.
            </p>
          </div>
          <div className="loop-grid">
            {groundLoop.map((g) => (
              <article className="loop-node reveal" key={g.num}>
                <span className="n">{g.num}</span>
                <h4>{g.title}</h4>
                <p>{g.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- FULL SPECTRUM ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Full-spectrum political consulting</span>
            <h2>Where INPL can add strategic depth.</h2>
          </div>
          <div className="grid grid-2">
            {SPECTRUM.map((s) => (
              <div className="chapter-svc reveal" key={s}>
                <h4 style={{ marginBottom: 0 }}>{s}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>The INPL difference</h2>
              <p>
                Our political lens brings together policy understanding, political strategy, field
                research, communication and implementation thinking — helping leadership understand the
                public environment and build a durable connection between intent and ground reality.
              </p>
            </div>
            <Link className="btn btn-ember" to="/contact">Discuss a political mandate <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
