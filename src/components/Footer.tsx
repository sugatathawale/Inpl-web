import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand">
              <img
                className="brand-icon brand-icon--footer"
                src="/img/logo-icon.png"
                alt=""
                width={192}
                height={192}
                aria-hidden="true"
              />
              <span className="brand-text">
                <span className="brand-name">INPL</span>
                <span className="brand-sub">Policy · Governance · Political Strategy</span>
              </span>
            </div>
            <p className="footer-about">
              From voice to decision. From policy to delivery. From delivery to impact.
              We close the distance between the file and the field.
            </p>
          </div>

          <div>
            <h4>Explore</h4>
            <div className="footer-links">
              <Link to="/about">About INPL</Link>
              <Link to="/what-we-do">What We Do</Link>
              <Link to="/how-we-work">How We Work</Link>
              <Link to="/political">Political Strategy</Link>
              <Link to="/insights">Insights &amp; Work</Link>
              <Link to="/about#founders">Founders</Link>
            </div>
          </div>

          <div>
            <h4>Capabilities</h4>
            <div className="footer-links">
              <Link to="/what-we-do#policy-design">Policy Design</Link>
              <Link to="/what-we-do#delivery">Last-Mile Delivery</Link>
              <Link to="/what-we-do#research">Research &amp; Impact</Link>
              <Link to="/political">Political Strategy</Link>
            </div>
          </div>

          <div>
            <h4>Positioning</h4>
            <div className="footer-links">
              <span>We close the distance between the file and the field.</span>
              <span>We measure receipt, not sanction.</span>
              <span>Co-create · Execute · Amplify</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Impact Niti Policy Lab</span>
          <span className="footer-note">
            Proposal status is stated explicitly; no implementation or outcomes are implied.
          </span>
        </div>
      </div>
    </footer>
  );
}
