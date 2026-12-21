import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { WHATSAPP_URL } from '../data/contact';

type NavItem = {
  label: string;
  to: string;
  children: { label: string; to: string }[];
};

const NAV: NavItem[] = [
  {
    label: 'About',
    to: '/about',
    children: [
      { label: 'Why INPL Exists', to: '/about#why' },
      { label: 'Who We Are', to: '/about#who-we-are' },
      { label: 'Our Operating Belief', to: '/about#belief' },
      { label: 'Experience', to: '/about#experience' },
      { label: 'Founders', to: '/about#founders' },
    ],
  },
  {
    label: 'What We Do',
    to: '/what-we-do',
    children: [
      { label: 'Policy Design & Governance', to: '/what-we-do#policy-design' },
      { label: 'Delivery & Last-Mile Execution', to: '/what-we-do#delivery' },
      { label: 'Research, Data & Impact', to: '/what-we-do#research' },
      { label: 'Communication & Political Strategy', to: '/what-we-do#political' },
      { label: 'Public Relations & Strategic Communications', to: '/what-we-do#pr' },
      { label: 'Capacity Building', to: '/what-we-do#capacity' },
      { label: 'Problem Ownership Model', to: '/what-we-do#ownership' },
    ],
  },
  {
    label: 'How We Work',
    to: '/how-we-work',
    children: [
      { label: 'Six Stages', to: '/how-we-work#stages' },
      { label: 'Field Gallery', to: '/how-we-work#gallery' },
      { label: 'Engagement Models', to: '/how-we-work#engagement' },
      { label: 'What a Client Receives', to: '/how-we-work#client-receives' },
      { label: 'INPL Standard', to: '/how-we-work#standard' },
      { label: 'Who We Work With', to: '/how-we-work#clients' },
    ],
  },
  {
    label: 'Political Strategy',
    to: '/political',
    children: [
      { label: 'Political Leadership', to: '/political#leadership' },
      { label: 'Political Intelligence', to: '/political#intelligence' },
      { label: 'Constituency Research', to: '/political#chapters' },
      { label: 'Ground Intelligence & Connectivity', to: '/political#ground' },
      { label: 'Political Communication', to: '/political#chapters' },
      { label: 'Campaign Strategy', to: '/political#chapters' },
      { label: 'Governance-to-Political Connect', to: '/political#chapters' },
    ],
  },
  {
    label: 'Insights & Work',
    to: '/insights',
    children: [
      { label: 'Selected Strategic Work', to: '/insights#work' },
      { label: 'Field Stories', to: '/gallery' },
      { label: 'INPL Perspectives', to: '/insights#perspectives' },
      { label: 'Policy & Governance Insights', to: '/insights#perspectives' },
    ],
  },
];

function pathMatches(item: NavItem, pathname: string) {
  const base = item.to.split('#')[0];
  return pathname === base;
}

export default function Nav() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDesktop, setOpenDesktop] = useState<string | null>(null);
  const [openMobile, setOpenMobile] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearClose = () => {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (label: string, item?: HTMLElement) => {
    clearClose();
    /* Right-anchored menus need to know where the tab's centre is so the caret points at it. */
    if (item) item.style.setProperty('--caret-x', `${item.offsetWidth / 2}px`);
    setOpenDesktop(label);
  };

  const scheduleClose = () => {
    clearClose();
    closeTimer.current = setTimeout(() => setOpenDesktop(null), 160);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    setOpen(false);
    setOpenDesktop(null);
    setOpenMobile(null);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        setOpenDesktop(null);
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1100) setOpen(false);
    };
    const onPointer = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDesktop(null);
      }
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    document.addEventListener('mousedown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
      document.removeEventListener('mousedown', onPointer);
      clearClose();
    };
  }, []);

  return (
    <>
      <header className={`nav${scrolled ? ' scrolled' : ''}`} ref={navRef}>
        <div className="container">
          <Link className="brand" to="/" aria-label="Impact Niti Policy Lab — home">
            <img
              className="brand-logo"
              src="/img/logo.png"
              alt="INPL — Impact Niti Policy Lab"
              width={272}
              height={192}
            />
          </Link>

          <nav className="nav-links" aria-label="Primary">
            {NAV.map((item) => {
              const isOpen = openDesktop === item.label;
              const active = pathMatches(item, pathname);
              return (
                <div
                  className={`nav-item${isOpen ? ' open' : ''}${active ? ' active' : ''}`}
                  key={item.label}
                  onMouseEnter={(e) => openMenu(item.label, e.currentTarget)}
                  onMouseLeave={scheduleClose}
                  onFocus={(e) => openMenu(item.label, e.currentTarget)}
                  onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) scheduleClose(); }}
                >
                  <Link
                    to={item.to}
                    className="nav-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDesktop(null)}
                  >
                    {item.label}
                    <svg className="nav-chevron" viewBox="0 0 12 12" aria-hidden="true">
                      <path d="M3 4.75 L6 7.75 L9 4.75" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </Link>
                  <div className="nav-dropdown">
                    <div className="nav-dropdown-panel">
                      {item.children.map((child) => (
                        <Link
                          key={child.label}
                          to={child.to}
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => setOpenDesktop(null)}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </nav>

          <div className="nav-cta">
            {/* <Link className="btn btn-primary" to="/contact">Start a Conversation</Link> */}
            <a
              className="btn btn-primary"
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              Start a Conversation
            </a>
                      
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

      <div className={`mobile-menu${open ? ' open' : ''}`} id="mobileMenu">
        <div className="container">
          {NAV.map((item) => {
            const expanded = openMobile === item.label;
            return (
              <div className={`mobile-group${expanded ? ' open' : ''}`} key={item.label}>
                <button
                  type="button"
                  className="mobile-trigger"
                  aria-expanded={expanded}
                  onClick={() => setOpenMobile(expanded ? null : item.label)}
                >
                  {item.label}
                  <svg className="nav-chevron" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 4.5 L6 8 L9.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
                {expanded && (
                  <div className="mobile-sub">
                    <Link to={item.to} onClick={() => setOpen(false)}>Overview</Link>
                    {item.children.map((child) => (
                      <Link key={child.label} to={child.to} onClick={() => setOpen(false)}>
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <a
            className="btn btn-primary"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
          >
            Start a Conversation
          </a>
        </div>
      </div>
    </>
  );
}
