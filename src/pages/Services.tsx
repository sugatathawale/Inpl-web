import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { capabilities, steps, models, problems, clientReceives } from '../data/content';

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

export default function Services() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container page-head-grid">
          <div>
            <div className="crumb"><Link to="/">Home</Link><i>/</i>Services</div>
            <span className="eyebrow">Capabilities &amp; engagement</span>
            <h1>The same work, seen through connected entry points.</h1>
            <p className="lede">
              Clients can engage INPL for a defined piece of work or for the full chain — from
              diagnosis and policy architecture through implementation, measurement and public
              communication. The scope should follow the problem, not force the problem into a
              fixed package.
            </p>
          </div>
          <figure className="page-head-photo reveal">
            <img src="/img/img01.jpg" alt="INPL field team in a community consultation" />
            <figcaption>Field consultation, ahead of policy design</figcaption>
          </figure>
        </div>
      </section>

      {/* ---------- CAPABILITIES ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">01 · Capabilities</span>
            <h2>Six capabilities that connect, not silos.</h2>
            <p className="lede">
              A client can enter through policy, governance, research, delivery or communication.
              The work stays connected so the intervention does not fracture into disconnected
              reports and activities.
            </p>
          </div>

          {capabilities.map((c) => (
            <article className="svc reveal" id={c.id} key={c.id}>
              <span className="svc-num">{c.num}</span>
              <div className="svc-body">
                <div>
                  <h2>{c.title}</h2>
                  <p className="svc-tagline">{c.tagline}</p>
                  <p>{c.body}</p>
                </div>
                <div className="svc-side">
                  <div className="svc-detail">
                    <strong>What we produce</strong>{c.produces}
                  </div>
                  <div className="svc-detail">
                    <strong>Typical entry point</strong>{c.entry}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ---------- PROBLEMS ---------- */}
      <section className="section section--paper" id="problems">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">02 · Problems we solve</span>
            <h2>Start with the problem. Not the service.</h2>
            <p className="lede">
              Institutions rarely arrive asking for a neatly packaged consulting service. They
              arrive with a problem: a policy that is not moving, a programme that is not reaching
              people, a system that lacks intelligence, or a strong initiative that is not understood.
            </p>
          </div>

          <div className="prob-grid">
            {problems.map((p) => (
              <article className="prob reveal" key={p.tag}>
                <div className="prob-tag">{p.tag}</div>
                <q>{p.quote}</q>
                <p>{p.body}</p>
                <div className="prob-flow">{p.flow}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- HOW AN ENGAGEMENT RUNS ---------- */}
      <section className="section" id="stages">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">03 · How an engagement runs</span>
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

      {/* ---------- ENGAGEMENT MODELS ---------- */}
      <section className="section section--paper" id="engagement">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">04 · Engagement models</span>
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

      {/* ---------- WHAT A CLIENT RECEIVES ---------- */}
      <section className="section" id="client-receives">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">05 · What a client receives</span>
            <h2>From conversation to something the institution can use.</h2>
            <p className="lede">
              INPL’s work is designed to leave behind usable artefacts, operating clarity and evidence —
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

      {/* ---------- OWNERSHIP MODEL ---------- */}
      <section className="section section--paper" id="ownership">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">06 · Our operating principle</span>
            <h2>The Problem Ownership Model</h2>
            <p className="lede">
              Policy effectiveness is maximised when solutions are not merely designed <em>for</em> a
              community, but owned <em>by</em> it. Co-creation is an operating step, not a
              consultation ritual.
            </p>
          </div>

          <div className="own-grid">
            <article className="own reveal">
              <div className="prob-tag">01 · Problem owners</div>
              <h3>The community</h3>
              <ul>
                <li>Lived experience</li>
                <li>Local knowledge</li>
                <li>Everyday constraints</li>
                <li>What will actually work</li>
              </ul>
            </article>
            <div className="own-arrow" aria-hidden="true">→</div>
            <article className="own mid reveal">
              <div className="prob-tag">02 · INPL</div>
              <h3>Co-creation + translation</h3>
              <ul>
                <li>Turn lived experience into administrative language</li>
                <li>Turn administrative intent into something people can use</li>
                <li>Design thinking + field evidence + political judgement</li>
              </ul>
            </article>
            <div className="own-arrow" aria-hidden="true">→</div>
            <article className="own reveal">
              <div className="prob-tag">03 · Problem brokers</div>
              <h3>The institution</h3>
              <ul>
                <li>Budget &amp; authority</li>
                <li>Administrative reach</li>
                <li>Policy frameworks</li>
                <li>What can actually be sanctioned</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* ---------- WHO WE WORK WITH ---------- */}
      <section className="section section--ink">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">07 · Who we work with</span>
            <h2>Built for institutions that have to make public decisions work.</h2>
            <p className="lede">
              INPL can work with the institution that owns the mandate, the leadership that needs
              decision support, or the partner responsible for making a programme work on the ground.
            </p>
          </div>

          <div className="grid grid-3">
            {CLIENTS.map((c) => (
              <article className="card on-ink reveal" key={c.num}>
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

      {/* ---------- CTA ---------- */}
      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Not sure which capability you need?</h2>
              <p>
                Start with the problem. The right first conversation is not “What service do you
                need?” but “What public problem are you trying to move — and where is it currently stuck?”
              </p>
            </div>
            <Link className="btn btn-ember" to="/contact">Discuss a problem <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
