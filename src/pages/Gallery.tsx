import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Close } from '../components/Icons';
import { useReveal } from '../components/useReveal';
import {
  galleryItems,
  galleryFilters,
  photoGallery,
  type GalleryCategory,
  type GalleryItem,
  type PhotoItem,
} from '../data/content';

type Mode = 'photos' | 'stories';

export default function Gallery() {
  const [mode, setMode] = useState<Mode>('photos');
  const [filter, setFilter] = useState<'all' | GalleryCategory>('all');
  const [photo, setPhoto] = useState<PhotoItem | null>(null);
  const [story, setStory] = useState<GalleryItem | null>(null);
  const [photoIndex, setPhotoIndex] = useState(0);

  const visibleStories = useMemo(
    () => (filter === 'all' ? galleryItems : galleryItems.filter((i) => i.category === filter)),
    [filter],
  );

  useReveal([mode, filter]);

  useEffect(() => {
    const open = photo || story;
    if (!open) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPhoto(null);
        setStory(null);
      }
      if (photo && e.key === 'ArrowRight') {
        const next = (photoIndex + 1) % photoGallery.length;
        setPhotoIndex(next);
        setPhoto(photoGallery[next]);
      }
      if (photo && e.key === 'ArrowLeft') {
        const next = (photoIndex - 1 + photoGallery.length) % photoGallery.length;
        setPhotoIndex(next);
        setPhoto(photoGallery[next]);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [photo, story, photoIndex]);

  const openPhoto = (p: PhotoItem, idx: number) => {
    setPhotoIndex(idx);
    setPhoto(p);
  };

  return (
    <main>
      <section className="page-head">
        <div className="container">
          <div className="crumb"><Link to="/">Home</Link><i>/</i>Gallery</div>
          <span className="eyebrow">Visual field stories</span>
          <h1>Where policy meets people.</h1>
          <p className="lede">
            Photographs from field visits, workshops and public sessions — the environments behind
            INPL&apos;s work — alongside selected strategic concepts.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="gal-mode" role="tablist" aria-label="Gallery view">
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'photos'}
              className={`gal-mode-btn${mode === 'photos' ? ' active' : ''}`}
              onClick={() => setMode('photos')}
            >
              Field photos
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mode === 'stories'}
              className={`gal-mode-btn${mode === 'stories' ? ' active' : ''}`}
              onClick={() => setMode('stories')}
            >
              Stories &amp; concepts
            </button>
          </div>

          {mode === 'photos' ? (
            <div className="photo-masonry">
              {photoGallery.map((p, idx) => (
                <button
                  type="button"
                  className={`photo-tile reveal${p.tall ? ' tall' : ''}`}
                  key={p.src}
                  onClick={() => openPhoto(p, idx)}
                  aria-label={`View photo: ${p.caption}`}
                >
                  <img src={p.src} alt={p.alt} loading="lazy" />
                  <span className="photo-meta">
                    <span className="photo-label">{p.label}</span>
                    <span className="photo-cap">{p.caption}</span>
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <>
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
                {visibleStories.map((item) => (
                  <button
                    className={`gal-item reveal ${item.size}`}
                    key={item.title + item.kicker}
                    onClick={() => setStory(item)}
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
            </>
          )}
        </div>
      </section>

      <section className="section section--ink section--tight">
        <div className="container">
          <div className="belief reveal">
            <span className="eyebrow">How to read this section</span>
            <blockquote style={{ fontSize: 'clamp(1.05rem,2vw,1.4rem)' }}>
              These photographs document field presence, workshops and public sessions. Strategic
              concepts are proposals unless explicitly identified as implemented.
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

      {photo && (
        <div
          className="lightbox photo-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={photo.caption}
          onClick={(e) => { if (e.target === e.currentTarget) setPhoto(null); }}
        >
          <button className="lb-close" onClick={() => setPhoto(null)} aria-label="Close" autoFocus>
            <Close />
          </button>
          <button
            type="button"
            className="lb-nav lb-prev"
            aria-label="Previous photo"
            onClick={() => {
              const next = (photoIndex - 1 + photoGallery.length) % photoGallery.length;
              setPhotoIndex(next);
              setPhoto(photoGallery[next]);
            }}
          >
            ‹
          </button>
          <figure className="lb-photo">
            <img src={photo.src} alt={photo.alt} />
            <figcaption>
              <span className="photo-label">{photo.label}</span>
              <strong>{photo.caption}</strong>
              <span className="lb-count">{photoIndex + 1} / {photoGallery.length}</span>
            </figcaption>
          </figure>
          <button
            type="button"
            className="lb-nav lb-next"
            aria-label="Next photo"
            onClick={() => {
              const next = (photoIndex + 1) % photoGallery.length;
              setPhotoIndex(next);
              setPhoto(photoGallery[next]);
            }}
          >
            ›
          </button>
        </div>
      )}

      {story && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lbTitle"
          onClick={(e) => { if (e.target === e.currentTarget) setStory(null); }}
        >
          <div className="lb-panel">
            <button className="lb-close" onClick={() => setStory(null)} aria-label="Close" autoFocus>
              <Close />
            </button>
            <span className="eyebrow">{story.kicker}</span>
            <h2 id="lbTitle">{story.title}</h2>
            <p>{story.detail}</p>
            <div className="lb-meta">
              {story.meta.map(([label, value]) => (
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
