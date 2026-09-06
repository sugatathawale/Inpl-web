import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Close } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import { galleryItems, galleryFilters, type GalleryCategory, type GalleryItem } from '../data/content';

export default function Gallery() {
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [active, setActive] = useState<GalleryItem | null>(null);

  const visible = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((i) => i.category === filter)),
    [filter],
  );

  useReveal([filter]);

  /* Lock scroll + close on Escape while the lightbox is open */
  useEffect(() => {
    if (!active) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setActive(null); };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [active]);

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link><i>/</i>Gallery</div>
          <span className="eyebrow">Visual field stories</span>
          <h1>Where policy meets people.</h1>
          <p className="lede">
            These visual stories show the environments behind the work — community conversations,
            institutional decisions, field delivery, data and public communication — alongside the
            strategic concepts developed by the practice.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="gal-filters" role="group" aria-label="Filter gallery">
            {galleryFilters.map((f) => (
              <button
                key={f.id}
                className={`gal-filter${filter === f.id ? ' active' : ''}`}
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="gal-grid">
            {visible.map((item) => (
              <button
                className={`gal-item reveal ${item.size}`}
                key={item.title + item.kicker}
                onClick={() => setActive(item)}
                aria-label={`View story: ${item.title}`}
              >
                {item.cover.type === 'img' ? (
                  <img src={item.cover.src} alt={item.title} loading="lazy" />
                ) : (
                  <div className={`gal-art ${item.cover.variant}`}>
                    <div className="rings"><i /><i /><i /></div>
                  </div>
                )}
                <div className="gal-veil" />
                <div className="gal-body">
                  <span className="gal-kicker">{item.kicker}</span>
                  <h3>{item.title}</h3>
                  <p>{item.blurb}</p>
                  <span className="gal-more">View story <ArrowRight /></span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--ink section--tight">
        <div className="container">
          <div className="belief reveal">
            <span className="eyebrow">How to read this section</span>
            <blockquote style={{ fontSize: 'clamp(1.05rem,2vw,1.4rem)' }}>
              These are selected strategic proposals and concept documents developed by the practice
              and its leadership. Unless a project is explicitly identified as implemented, we do not
              claim implementation, beneficiary outcomes or government adoption.
            </blockquote>
            <cite>Proposal status is stated explicitly</cite>
          </div>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="cta-band reveal">
            <div>
              <h2>Want the thinking behind a concept?</h2>
              <p>
                We are happy to walk through how a problem was framed, how the architecture was
                built and what would be required to make it executable.
              </p>
            </div>
            <Link className="btn btn-ember" to="/contact">Start a conversation <ArrowRight /></Link>
          </div>
        </div>
      </section>

      {/* ---------- LIGHTBOX ---------- */}
      {active && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lbTitle"
          onClick={(e) => { if (e.target === e.currentTarget) setActive(null); }}
        >
          <div className="lb-panel">
            <button className="lb-close" onClick={() => setActive(null)} aria-label="Close" autoFocus>
              <Close />
            </button>
            <span className="eyebrow">{active.kicker}</span>
            <h2 id="lbTitle">{active.title}</h2>
            <p>{active.detail}</p>
            <div className="lb-meta">
              {active.meta.map(([label, value]) => (
                <div key={label}>
                  <span>{label}</span>
                  <strong>{value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
