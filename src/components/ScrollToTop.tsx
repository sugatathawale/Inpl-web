import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/** Resets scroll on route change; honours in-page hash links. */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      return;
    }

    const id = hash.replace('#', '');
    let tries = 0;
    const jump = () => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
      if (tries++ < 12) requestAnimationFrame(jump);
    };
    jump();
  }, [pathname, hash]);

  return null;
}
