import { EventGlyph } from '../assets/svg/eventIcons';
import type { WeddingEvent } from '../data/wedding';
import { useI18n } from '../i18n';

/**
 * One ritual in the programme, set like a line on a printed card: the time in small gold type,
 * the ritual's name, the card's own note (e.g. "શુભ ચોઘડિયે") and a one-line explanation.
 * No box: the timeline's gold thread and the medallion carry the structure.
 * `highlight` (the hast melap) sets the name in wine and a touch larger.
 * `timeAside`: the timeline shows the time in its own column from `sm` up, so this shows it only on phones.
 */
export function EventCard({
  event,
  highlight = false,
  timeAside = false,
}: {
  event: WeddingEvent;
  highlight?: boolean;
  timeAside?: boolean;
}) {
  const { L, time, timeRange, lang } = useI18n();
  const when = event.endTime ? timeRange(event.time, event.endTime) : time(event.time);

  return (
    <div className="min-w-0">
      <p className={`q-label caps-spaced font-medium ${timeAside ? 'sm:hidden' : ''}`}>{when}</p>
      <h3
        className={`font-display leading-(--lh-display) text-balance ${
          highlight ? 'text-[clamp(1.35rem,5.2vw,1.7rem)] text-rosewine' : 'text-[clamp(1.2rem,4.6vw,1.45rem)] text-forest'
        }`}
      >
        {L(event.name)}
      </h3>
      {event.note && <p className={`font-body text-[0.95rem] leading-(--lh-body) text-rosewine/85 ${lang === 'en' ? 'italic' : ''}`}>{L(event.note)}</p>}
      <p className="mt-1 max-w-[32rem] font-body text-[0.97rem] leading-(--lh-body) text-ink/70 text-pretty">{L(event.about)}</p>
    </div>
  );
}

/** The ritual's line icon in a small ivory medallion, for the timeline thread. */
export function EventMedal({ event, highlight = false }: { event: WeddingEvent; highlight?: boolean }) {
  return (
    <span aria-hidden="true" className={`ev-medal size-10 sm:size-11 ${highlight ? 'ev-medal--hi' : ''}`}>
      <EventGlyph icon={event.icon} className={`size-[22px] sm:size-6 ${highlight ? 'text-rosewine' : 'text-forest'}`} />
    </span>
  );
}
