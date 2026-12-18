import { Fragment, useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { CalendarPlus, Download, ExternalLink, MapPin } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import { GoldRule } from '../../assets/svg/botanicals';
import { mapsLink, venueOf, wedding, type Day } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { siteRoot } from '../../lib/asset';
import { downloadIcs, googleCalendarUrl, type CalendarEvent } from '../../lib/calendar';
import { EventCard, EventMedal } from '../EventCard';
import { FadeIn, SectionHeading } from './common';

function useCalendarEvent() {
  const { t, L, time, timeRange, coupleShort } = useI18n();
  return (day: Day): CalendarEvent => {
    const venue = venueOf(day);
    const program = day.events
      .map((e) => `${e.endTime ? timeRange(e.time, e.endTime) : time(e.time)} · ${L(e.name)}`)
      .join('\n');
    return {
      uid: `${day.id}-${day.date}@pooja-weds-mayur`,
      title: t.events.calendarTitle(coupleShort(), L(day.title)),
      details: `${t.events.calendarDetails}:\n${program}\n\n${L(venue.name)}\n${L(venue.address)}\n\n${siteRoot(wedding.siteUrl)}`,
      // English address: map apps find it more reliably.
      location: `${venue.name.en}, ${venue.address.en}`,
      start: day.calendar.start,
      end: day.calendar.end,
    };
  };
}

/** Splits "YYYY-MM-DD" into the pieces a day tab shows: "2 February" and the weekday. */
function useDateParts() {
  const { t, num } = useI18n();
  return (iso: string) => {
    const [y = 0, mo = 1, d = 1] = iso.split('-').map(Number);
    return {
      dayMonth: `${num(d)} ${t.common.months[mo - 1]}`,
      weekday: t.common.weekdays[new Date(Date.UTC(y, mo - 1, d)).getUTCDay()],
    };
  };
}

/** Fired by the date stubs in the Dates calendar: `{ day: 'day1' | 'day2' }` selects that day's tab. */
const SELECT_DAY_EVENT = 'pm:select-day';

/*
 * Timeline geometry. Phones: medallion column on the left, text beside it.
 * md and up: a centred spine; the time sits to its left, the ritual to its right.
 */
const ROW =
  'relative grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-5 pb-10 last:pb-0 md:grid-cols-[minmax(0,1fr)_2.75rem_minmax(0,1fr)] md:gap-x-8 md:pb-12';
const THREAD = 'left-[calc(1.25rem-0.5px)] top-[calc(2.5rem+6px)] bottom-1.5 md:left-[calc(50%-0.5px)] md:top-[calc(2.75rem+6px)]';

function DayPanel({ day }: { day: Day }) {
  const { t, L, time, timeRange } = useI18n();
  const venue = venueOf(day);
  const toCal = useCalendarEvent();
  const cal = toCal(day);

  return (
    <div>
      {/* the day's line on the card: its name, the tithi and where it happens */}
      <div className="mx-auto mb-12 max-w-[42rem] text-center sm:mb-14">
        {L(day.title) !== t.events.heading && (
          <p className="font-display text-[clamp(1.35rem,4.8vw,1.75rem)] leading-(--lh-display) text-rosewine text-balance">{L(day.title)}</p>
        )}
        <p className="font-body text-[0.98rem] leading-(--lh-body) text-forest/80 text-balance">{L(day.tithi)}</p>
        <p className="q-label caps-spaced mt-5">{L(venue.label)}</p>
        <a href={mapsLink(venue)} target="_blank" rel="noopener noreferrer" className="q-link max-w-full">
          <MapPin aria-hidden="true" />
          <span className="min-w-0 text-balance">{L(venue.name)}</span>
          <ExternalLink aria-hidden="true" className="size-3.5 opacity-70" />
        </a>
      </div>

      <ol className="mx-auto max-w-[36rem] md:max-w-[52rem]">
        {day.events.map((e, i) => {
          const highlight = e.icon === 'hastmelap';
          const last = i === day.events.length - 1;
          return (
            <m.li
              key={e.id}
              className={ROW}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -40px 0px' }}
              transition={{ duration: 0.5, ease: [0.22, 0.8, 0.24, 1], delay: Math.min(i, 4) * 0.04 }}
            >
              {!last && <span aria-hidden="true" className={`ev-thread ${THREAD}`} />}
              {/* md and up: the time, set to the left of the spine */}
              <p className="hidden pt-[0.45rem] text-right md:block">
                <span className="font-display text-[1.12rem] leading-[1.7] text-gold-deep text-balance">
                  {e.endTime ? timeRange(e.time, e.endTime) : time(e.time)}
                </span>
              </p>
              <EventMedal event={e} highlight={highlight} />
              <EventCard event={e} highlight={highlight} timeAside />
            </m.li>
          );
        })}
      </ol>

      <div className="mt-14 flex flex-col items-center text-center sm:mt-16">
        <GoldRule />
        <p className="q-label caps-spaced mt-6 inline-flex items-center gap-2 text-forest/75">
          <CalendarPlus aria-hidden="true" className="size-4 text-gold-deep" />
          {t.events.addToCalendar}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-6 sm:gap-x-5">
          <a href={googleCalendarUrl(cal)} target="_blank" rel="noopener noreferrer" className="q-link">
            {t.events.google}
          </a>
          <span aria-hidden="true" className="q-sep hidden sm:inline-block" />
          <button type="button" onClick={() => downloadIcs(cal, `pooja-mayur-${day.id}.ics`)} className="q-link">
            <Download aria-hidden="true" />
            {t.events.ics}
          </button>
        </div>
      </div>
    </div>
  );
}

/** "લગ્નોત્સવ ના મધુર અવસરો": the two-day programme. */
export function EventsSection() {
  const { t, num } = useI18n();
  const parts = useDateParts();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const days = wedding.days;
  const day = days[active] ?? days[0]!;

  // The Dates calendar above asks for a day (then scrolls here itself).
  useEffect(() => {
    const onSelect = (e: Event) => {
      const id = (e as CustomEvent<{ day?: unknown } | null>).detail?.day;
      const i = wedding.days.findIndex((d) => d.id === id);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(SELECT_DAY_EVENT, onSelect);
    return () => window.removeEventListener(SELECT_DAY_EVENT, onSelect);
  }, []);

  const onKey = (e: KeyboardEvent) => {
    let next: number;
    if (e.key === 'ArrowRight') next = (active + 1) % days.length;
    else if (e.key === 'ArrowLeft') next = (active - 1 + days.length) % days.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = days.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="events" aria-labelledby="events-title" className="wash-c fade-t fade-b section-pad py-16 sm:py-20 md:py-24">
      <SectionHeading id="events" title={t.events.heading} subtitle={t.events.subheading} />

      {/* day tabs: compact two-line labels (the big date numerals live in the Dates calendar above) */}
      <FadeIn className="mx-auto mb-10 max-w-lg sm:mb-12">
        <div role="tablist" aria-label={t.events.heading} onKeyDown={onKey} className="flex items-stretch justify-center">
          {days.map((d, i) => {
            const selected = i === active;
            const p = parts(d.date);
            return (
              <Fragment key={d.id}>
                {i > 0 && (
                  <span aria-hidden="true" className="mx-2 w-px shrink-0 bg-gradient-to-b from-gold/0 via-gold/60 to-gold/0 sm:mx-6" />
                )}
                <button
                  ref={(el) => {
                    tabs.current[i] = el;
                  }}
                  role="tab"
                  id={`tab-${d.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${d.id}`}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(i)}
                  className="ev-tab group relative flex min-w-0 flex-1 flex-col items-center px-2 pb-6 pt-1 text-center"
                >
                  <span className={`q-label caps-spaced block ${selected ? '' : 'text-ink/60'}`}>{t.common.dayN(num(i + 1))}</span>
                  <span
                    className={`mt-0.5 block font-display text-[clamp(1.15rem,4.4vw,1.4rem)] leading-(--lh-display) ${
                      selected ? 'text-rosewine' : 'text-ink/60 group-hover:text-ink/80'
                    }`}
                  >
                    {p.dayMonth}
                  </span>
                  <span className={`block font-body text-[0.95rem] leading-(--lh-body) ${selected ? 'text-forest' : 'text-ink/60'}`}>
                    {p.weekday}
                  </span>
                  {/* the chosen day: a small gold flourish underneath (fades, never slides) */}
                  <span
                    aria-hidden="true"
                    className={`absolute bottom-1 left-1/2 flex -translate-x-1/2 items-center gap-1.5 transition-opacity duration-300 ${
                      selected ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    <span className="h-px w-7 bg-gradient-to-r from-gold/0 to-gold" />
                    <span className="size-1.5 rotate-45 bg-gold" />
                    <span className="h-px w-7 bg-gradient-to-l from-gold/0 to-gold" />
                  </span>
                </button>
              </Fragment>
            );
          })}
        </div>
      </FadeIn>

      <div id={`panel-${day.id}`} role="tabpanel" aria-labelledby={`tab-${day.id}`}>
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={day.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.28, ease: [0.22, 0.8, 0.24, 1] }}
          >
            <DayPanel day={day} />
          </m.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
