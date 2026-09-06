import { useEffect, useState } from 'react';
import { NavLink, Link } from 'react-router-dom';

const LINKS = [
  { to: '/', label: 'Home', num: '01' },
  { to: '/services', label: 'Services', num: '02' },
  { to: '/political', label: 'Political', num: '03' },
  { to: '/gallery', label: 'Gallery', num: '04' },
  { to: '/contact', label: 'Contact', num: '05' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Lock scroll while the mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    const onResize = () => { if (window.innerWidth > 1040) setOpen(false); };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  const brand = (
    <>
      <img
        className="brand-icon"
        src="/img/logo-icon.png"
        alt=""
        width={192}
        height={192}
        aria-hidden="true"
      />
      <span className="brand-text">
        <span className="brand-name">Impact Niti Policy Lab</span>
        <span className="brand-sub">Policy · Governance · Strategy</span>
      </span>
    </>
  );

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`}>
        <div className="container">
          <Link className="brand" to="/" aria-label="Impact Niti Policy Lab — home">{brand}</Link>

          <nav className="nav-links" aria-label="Primary">
            {LINKS.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'}
                className={({ isActive }) => (isActive ? 'active' : '')}>
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="nav-cta">
            <Link className="btn btn-primary" to="/contact">Discuss a problem</Link>
            <button
              className={`nav-toggle${open ? ' open' : ''}`}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="mobileMenu"
              onClick={() => setOpen((v) => !v)}
            >
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`mobile-menu${open ? ' open' : ''}`}
        id="mobileMenu"
        onClick={(e) => { if ((e.target as HTMLElement).closest('a')) setOpen(false); }}
      >
        <div className="container">
          {LINKS.map((l) => (
            <Link key={l.to} to={l.to}>{l.label} <span>{l.num}</span></Link>
          ))}
          <Link className="btn btn-primary" to="/contact">Discuss a problem</Link>
        </div>
      </div>
    </>
  );
}
