import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { founders, foundersSynthesis, experience } from '../data/content';

export default function About() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link><i>/</i>About</div>
          <span className="eyebrow">About INPL</span>
          <h1>We close the distance between the file and the field.</h1>
          <p className="lede">
            Why we exist, who we are, what we believe, and the experience that informs the practice.
          </p>
        </div>
      </section>

      <section className="section" id="why">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">01 · Why INPL exists</span>
            <h2>We close the distance between the file and the field.</h2>
            <p className="lede">
              The distance between a decision and its impact is where good policy gets lost. A policy
              can be well-intentioned and still fail. A scheme can be sanctioned and still remain
              inaccessible. A budget can be allocated and still produce little visible change. The
              problem is rarely the absence of policy — it&apos;s the distance between the people who
              experience the problem and the systems responsible for solving it.
            </p>
          </div>
          <div className="gap-grid">
            <article className="gap-col reveal">
              <span className="card-num">01</span>
              <h3>Institutional intent</h3>
              <p>Policy goals, budgets, rules, and administrative systems.</p>
            </article>
            <article className="gap-col bridge reveal">
              <span className="card-num">02</span>
              <h3>The missing bridge</h3>
              <p>Evidence, delivery architecture, feedback, and communication.</p>
            </article>
            <article className="gap-col reveal">
              <span className="card-num">03</span>
              <h3>Lived reality</h3>
              <p>What citizens understand, access, use, and experience.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section--paper" id="who-we-are">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Who we are</span>
            <h2>We do not stop at the recommendation.</h2>
            <p className="lede">
              Impact Niti Policy Lab is a policy, governance, and political strategy firm. We are
              commissioned when an institution needs a policy to actually arrive — designed with the
              people who will live under it, executed to the last mile, measured honestly, and
              communicated so that delivery becomes visible.
            </p>
            <p className="lede">
              We are not a research firm that hands over a report, and not a campaign vendor that
              hands over a hashtag. We work across the chain because either half is weaker without
              the other.
            </p>
          </div>
        </div>
      </section>

      <section className="section section--ink" id="belief">
        <div className="container">
          <div className="belief reveal">
            <span className="eyebrow">Our operating belief</span>
            <blockquote>
              “Strategy is only as strong as its ability to work in the real world.”
            </blockquote>
            <p className="belief-body">
              We bring together people, evidence, policy, and execution to build responses grounded in reality.
            </p>
            <cite>Impact Niti Policy Lab</cite>
          </div>
        </div>
      </section>

      <section className="section" id="experience">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Experience that informs our practice</span>
            <h2>Experience is useful when it changes how we work.</h2>
            <p className="lede">
              The founders bring experience from government, public-sector advisory, research, media
              and political strategy. These assignments establish prior professional perspective —
              intentionally distinguished from INPL&apos;s selected strategic work.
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

      <section className="section section--paper" id="founders">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow">Founders</span>
            <h2>Two founders. Different journeys. One view of public problems.</h2>
            <p className="lede">
              Two complementary lenses shape INPL: public policy and governance on one side;
              electoral systems, field research, political strategy and communication on the other.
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

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Let’s start with one question.</h2>
              <p>What public problem are you trying to solve — and where does it currently get stuck?</p>
            </div>
            <Link className="btn btn-ember" to="/contact">Start a conversation <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
