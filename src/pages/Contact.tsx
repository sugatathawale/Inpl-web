import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Pin, Clock } from '../components/Icons';
import { useReveal } from '../components/useReveal';

const CONSTRAINTS = [
  'The policy', 'The institution', 'Delivery systems',
  'Citizen access', 'Communication', 'Measurement',
];

const ENGAGEMENTS = [
  'Diagnose — understand the problem',
  'Design — build the proposition',
  'Deliver — strengthen execution',
  'Transform — the full chain',
  'Not sure yet',
];

interface FormState {
  name: string;
  email: string;
  organisation: string;
  role: string;
  engagement: string;
  problem: string;
}

type Errors = Partial<Record<keyof FormState, string>>;

const EMPTY: FormState = {
  name: '', email: '', organisation: '', role: '', engagement: '', problem: '',
};

export default function Contact() {
  useReveal();

  const [form, setForm] = useState<FormState>(EMPTY);
  const [constraints, setConstraints] = useState<string[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (key: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  const toggleConstraint = (c: string) =>
    setConstraints((prev) => (prev.includes(c) ? prev.filter((x) => x !== c) : [...prev, c]));

  const validate = (): Errors => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Please tell us who you are.';
    if (!form.email.trim()) next.email = 'An email address is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim()))
      next.email = 'Please enter a valid email address.';
    if (!form.organisation.trim()) next.organisation = 'Please name your institution or organisation.';
    if (!form.problem.trim()) next.problem = 'Describe the problem — even a few lines helps.';
    else if (form.problem.trim().length < 20)
      next.problem = 'A little more detail will help us route this properly.';
    return next;
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length) {
      document.querySelector<HTMLElement>('.field.invalid input, .field.invalid textarea')?.focus();
      return;
    }
    /* Demo build: no backend is wired up, so the enquiry is not transmitted. */
    setSent(true);
    setForm(EMPTY);
    setConstraints([]);
  };

  const invalid = (k: keyof FormState) => (errors[k] ? ' invalid' : '');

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
            {/* ---------- FORM ---------- */}
            <div className="form-card reveal">
              <form onSubmit={onSubmit} noValidate>
                <div className="form-row">
                  <div className={`field${invalid('name')}`}>
                    <label htmlFor="name">Your name <i>*</i></label>
                    <input id="name" value={form.name} onChange={set('name')} placeholder="Full name" />
                    {errors.name && <span className="err">{errors.name}</span>}
                  </div>
                  <div className={`field${invalid('email')}`}>
                    <label htmlFor="email">Email <i>*</i></label>
                    <input id="email" type="email" value={form.email} onChange={set('email')} placeholder="you@institution.gov.in" />
                    {errors.email && <span className="err">{errors.email}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className={`field${invalid('organisation')}`}>
                    <label htmlFor="org">Institution / organisation <i>*</i></label>
                    <input id="org" value={form.organisation} onChange={set('organisation')} placeholder="Department, office or organisation" />
                    {errors.organisation && <span className="err">{errors.organisation}</span>}
                  </div>
                  <div className="field">
                    <label htmlFor="role">Your role</label>
                    <input id="role" value={form.role} onChange={set('role')} placeholder="Optional" />
                  </div>
                </div>

                <div className="field">
                  <label htmlFor="engagement">How would you like to engage?</label>
                  <select id="engagement" value={form.engagement} onChange={set('engagement')}>
                    <option value="">Select an engagement model — or leave it to us</option>
                    {ENGAGEMENTS.map((e) => <option key={e} value={e}>{e}</option>)}
                  </select>
                </div>

                <div className="field">
                  <label>Where is it currently stuck?</label>
                  <div className="chip-set">
                    {CONSTRAINTS.map((c) => (
                      <button
                        type="button"
                        key={c}
                        className={`chip${constraints.includes(c) ? ' on' : ''}`}
                        aria-pressed={constraints.includes(c)}
                        onClick={() => toggleConstraint(c)}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                  <span className="hint">Select any that apply — this helps us prepare for the first conversation.</span>
                </div>

                <div className={`field${invalid('problem')}`}>
                  <label htmlFor="problem">The problem <i>*</i></label>
                  <textarea
                    id="problem"
                    value={form.problem}
                    onChange={set('problem')}
                    placeholder="What public problem are you trying to move, and where does it currently get stuck?"
                  />
                  {errors.problem && <span className="err">{errors.problem}</span>}
                </div>

                <button className="btn btn-primary" type="submit" style={{ width: '100%' }}>
                  Send enquiry <ArrowRight />
                </button>

                {sent && (
                  <div className="form-status" role="status">
                    <strong>Thank you — your enquiry is noted.</strong>
                    This is a demonstration build with no backend connected, so nothing has actually
                    been transmitted. In production this would reach the INPL team directly.
                  </div>
                )}

                <p className="form-note">
                  Required fields are marked <i style={{ color: 'var(--ember)', fontStyle: 'normal' }}>*</i>.
                  We use what you share only to prepare for the first conversation.
                </p>
              </form>
            </div>

            {/* ---------- SIDE ---------- */}
            <aside className="side-stack">
              <div className="side-card ink reveal">
                <h3>What happens next</h3>
                <ol>
                  <li>We read the problem as you’ve described it and identify where the distance actually sits.</li>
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
                    <strong>contact@impactniti.in</strong>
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
                  <Link className="btn btn-ghost" to="/services">See our capabilities <ArrowRight /></Link>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </main>
  );
}
