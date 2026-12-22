import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Pin, Clock } from '../components/Icons';
import { useReveal } from '../components/useReveal';

export default function Contact() {
  useReveal();

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link><i>/</i>Contact</div>
          <span className="eyebrow">Start a conversation</span>
          <h1>Let’s start with one question.</h1>
          <p className="lede">
            What public problem are you trying to solve — and where does it currently get stuck?
            Tell us whether the constraint is the policy, the institution, the delivery system,
            access, communication or measurement. We’ll help you find what needs to change.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <div className="side-card ink reveal">
              <h3>What happens next</h3>
              <ol>
                <li>Email us the problem as you see it — we read it and identify where the distance actually sits.</li>
                <li>We come back with questions — not a pitch deck — to establish what is really constraining delivery.</li>
                <li>If there is a fit, we propose a scope that follows the problem rather than a fixed package.</li>
              </ol>
            </div>

            <div className="side-card reveal">
              <h3>Reach us directly</h3>
              <div className="contact-line">
                <span className="ic"><Mail /></span>
                <div>
                  <span>Email</span>
                  <strong><a href="mailto:contact@impactniti.in">contact@impactniti.in</a></strong>
                </div>
              </div>
              <div className="contact-line">
                <span className="ic"><Pin /></span>
                <div>
                  <span>Based in</span>
                  <strong>Maharashtra, India</strong>
                </div>
              </div>
              <div className="contact-line">
                <span className="ic"><Clock /></span>
                <div>
                  <span>Response time</span>
                  <strong>Within 3 working days</strong>
                </div>
              </div>
            </div>

            <div className="side-card reveal">
              <h3>Not sure what to ask for?</h3>
              <p>
                Start with the problem, not the service. If you can describe what is not moving,
                we can help define the right engagement — whether that is a diagnostic, a policy
                proposition, a delivery system or the full chain.
              </p>
              <div className="btn-row" style={{ marginTop: 18 }}>
                <Link className="btn btn-ghost" to="/what-we-do">See our capabilities <ArrowRight /></Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
