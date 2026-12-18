import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';
import { mapsEmbed, type Venue } from '../data/wedding';
import { useI18n } from '../i18n';

/**
 * Google Map that only loads once it scrolls near the screen (keeps the first load light).
 * Mounted like a plate in a printed card: gold hairline, ivory mat, inner hairline, colours muted.
 */
export function MapEmbed({ venue, className = '' }: { venue: Venue; className?: string }) {
  const { t, L } = useI18n();
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setShow(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: '300px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`map-plate ${className}`}>
      <div className="map-plate__inner">
        {show ? (
          <iframe
            title={t.venue.mapTitle(L(venue.name))}
            src={mapsEmbed(venue)}
            className="absolute inset-0 h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center text-forest/70">
            <span className="flex items-center gap-2 font-ui text-sm">
              <MapPin aria-hidden="true" className="size-5 text-gold-deep" />
              {t.venue.loadingMap}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
