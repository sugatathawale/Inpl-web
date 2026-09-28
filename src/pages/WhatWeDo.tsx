import { Link } from 'react-router-dom';
import { ArrowRight } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { capabilities, problems, photoGallery } from '../data/content';

const HEAD_IMG = photoGallery[8]?.src ?? '/img/gallery/field-09.jpg';

export default function WhatWeDo() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container page-head-grid">
          <div>
            <div className="crumb"><Link to="/">Home</Link><i>/</i>What We Do</div>
            <span className="eyebrow">What we do</span>
            <h1>Six capabilities. One connected delivery chain.</h1>
            <p className="lede">
              Most clients enter through one practice and stay for two. The chain is the product —
              from policy design and delivery to research, communication and capacity building.
            </p>
          </div>
          <figure className="page-head-photo reveal">
            <img src={HEAD_IMG} alt="INPL workshop and strategy session" />
            <figcaption>Capability in practice — workshops that connect evidence to delivery</figcaption>
          </figure>
        </div>
      </section>

      <section className="section" id="capabilities">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">01 · Capabilities</span>
            <h2>Six capabilities that connect, not silos.</h2>
            <p className="lede">
              A client can enter through policy, governance, research, delivery or communication.
              The work stays connected so the intervention does not fracture into disconnected reports.
            </p>
          </div>

          <div className="cap-card-grid">
            {capabilities.map((c) => (
              <article className="cap-card reveal" id={c.id} key={c.id}>
                <span className="cap-card-num">{c.num}</span>
                <h3>{c.title}</h3>
                <p className="cap-card-tag">{c.tagline}</p>
                <p>{c.body}</p>
                <div className="cap-card-meta">
                  <div>
                    <strong>Produces</strong>
                    <span>{c.produces}</span>
                  </div>
                  <div>
                    <strong>Entry</strong>
                    <span>{c.entry}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--paper" id="problems">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">02 · Problems we solve</span>
            <h2>Start with the problem. Not the service.</h2>
            <p className="lede">
              Institutions rarely arrive asking for a neatly packaged consulting service. They arrive
              with a problem. INPL begins there.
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

      <section className="section" id="ownership">
        <div className="container">
          <div className="section-head section-head--wide reveal">
            <span className="eyebrow">03 · Problem Ownership Model</span>
            <h2>The Problem Ownership Model</h2>
            <p className="lede">
              Policy effectiveness is maximised when solutions are not merely designed <em>for</em> a
              community, but owned <em>by</em> it.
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

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Not sure which capability you need?</h2>
              <p>Start with the problem — we&apos;ll help you find what needs to change.</p>
            </div>
            <Link className="btn btn-ember" to="/contact">Discuss a problem <ArrowRight /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
