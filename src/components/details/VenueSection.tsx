import { ExternalLink, MapPin, Navigation } from 'lucide-react';
import { mapsLink, wedding, type Venue } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { MapEmbed } from '../MapEmbed';
import { FadeIn, SectionHeading } from './common';

/** Google Maps turn-by-turn directions to a venue (from wherever the guest is). */
function directionsLink(v: Venue): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(v.mapQuery)}`;
}

/** One address, set like the "venue" block of a printed card, with two quiet map links. */
function VenueBlock({ venue, kicker, when, primary = false }: { venue: Venue; kicker: string; when?: string; primary?: boolean }) {
  const { t, L } = useI18n();
  return (
    <div className="text-center">
      <p className="q-label caps-spaced">{kicker}</p>
      {when && <p className="font-body text-[0.95rem] leading-(--lh-body) text-forest/75 text-balance">{when}</p>}
      <h3
        className={`mt-3 font-display leading-(--lh-display) text-forest text-balance ${
          primary ? 'text-[clamp(1.6rem,5.6vw,2.25rem)]' : 'text-[clamp(1.3rem,4.6vw,1.6rem)]'
        }`}
      >
        {L(venue.name)}
      </h3>
      {/* the address itself opens the map (the two links below stay for "Directions") */}
      <address className="mx-auto mt-2 max-w-[24rem] font-body not-italic leading-(--lh-body) text-pretty">
        <a
          href={mapsLink(venue)}
          target="_blank"
          rel="noopener noreferrer"
          title={t.venue.openInMaps}
          className="text-ink/75 underline decoration-gold/45 underline-offset-4 transition-colors hover:text-rosewine hover:decoration-rosewine/50"
        >
          {L(venue.address)}
        </a>
      </address>
      <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-5">
        <a href={mapsLink(venue)} target="_blank" rel="noopener noreferrer" className="q-link">
          <MapPin aria-hidden="true" />
          {t.venue.openInMaps}
          <ExternalLink aria-hidden="true" className="size-3 opacity-70" />
        </a>
        <span aria-hidden="true" className="q-sep hidden sm:inline-block" />
        <a href={directionsLink(venue)} target="_blank" rel="noopener noreferrer" className="q-link">
          <Navigation aria-hidden="true" className="size-3.5" />
          {t.venue.directions}
        </a>
      </div>
    </div>
  );
}

/** "શુભ લગ્ન સ્થળ": the hall beside its map. */
export function VenueSection() {
  const { t, L, num, date } = useI18n();
  const hall = wedding.venues.hall;
  const day2 = wedding.days.find((d) => d.venue === 'hall');

  return (
    <section id="venue" aria-labelledby="venue-title" className="wash-a fade-t fade-b section-pad py-16 sm:py-20 md:py-24">
      <SectionHeading id="venue" title={t.venue.heading} subtitle={t.venue.subheading} />

      <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-16">
        <FadeIn>
          <VenueBlock
            primary
            venue={hall}
            kicker={day2 ? `${t.common.dayN(num(wedding.days.indexOf(day2) + 1))} · ${L(day2.title)}` : L(hall.label)}
            // Both days are at the hall: "મંગળવાર ૦૨-૦૨-૨૦૨૭ · બુધવાર ૦૩-૦૨-૨૦૨૭".
            when={wedding.days.map((d) => date(d.date, 'card')).join(' · ')}
          />
        </FadeIn>
        <FadeIn delay={0.1}>
          <MapEmbed venue={hall} className="mx-auto aspect-[4/3] w-full max-w-[36rem] sm:aspect-[16/10] lg:aspect-[5/4] lg:max-w-none" />
        </FadeIn>
      </div>
    </section>
  );
}
