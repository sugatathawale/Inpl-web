import { Link } from 'react-router-dom';

type Photo = { src: string; alt: string; label: string };

interface PhotoCarouselProps {
  photos: Photo[];
}

/** An endlessly looping field gallery that pauses while the visitor explores a card. */
export default function PhotoCarousel({ photos }: PhotoCarouselProps) {
  const loopingPhotos = [...photos, ...photos];

  return (
    <div className="photo-carousel reveal">
      <div className="photo-carousel__viewport">
        <div className="photo-carousel__track" aria-label="Highlights from the field">
          {loopingPhotos.map((photo, index) => (
            <Link className="photo-carousel__card" to="/gallery" key={`${photo.src}-${index}`}>
              <img src={photo.src} alt={index < photos.length ? photo.alt : ''} loading="lazy" />
              <span>{photo.label}</span>
            </Link>
          ))}
        </div>
      </div>
      <p className="photo-carousel__hint">Hover to pause · Swipe to explore the full gallery</p>
    </div>
  );
}
