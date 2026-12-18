import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { asset } from '../../lib/asset';
import { FadeIn, SectionHeading } from './common';

/** Optional pre-wedding photos from public/photos/, mounted like prints on ivory. Hidden when the list in wedding.ts is empty. */
export function GallerySection() {
  const { t, num } = useI18n();
  if (wedding.gallery.length === 0) return null;
  return (
    <section id="gallery" aria-labelledby="gallery-title" className="paper fade-t fade-b section-pad py-16 sm:py-20 md:py-24">
      <SectionHeading id="gallery" title={t.gallery.heading} subtitle={t.gallery.subheading} />
      <ul className="mx-auto grid max-w-5xl grid-flow-dense grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-6">
        {wedding.gallery.map((src, i) => (
          <li key={src} className={i % 5 === 0 ? 'row-span-2' : ''}>
            <FadeIn delay={(i % 3) * 0.06} className="h-full">
              <figure className="h-full border border-gold/45 bg-ivory p-1.5 sm:p-2">
                <img
                  src={asset(src)}
                  alt={t.gallery.photoAlt(num(i + 1))}
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${i % 5 === 0 ? '' : 'aspect-[4/5]'}`}
                />
              </figure>
            </FadeIn>
          </li>
        ))}
      </ul>
    </section>
  );
}
