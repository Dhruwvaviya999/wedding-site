import { LotusArt } from '../../assets/svg/botanicals';
import { mapsLink, venueOf, type Day } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Garland } from './Garland';
import { ArchIcon, Rule, Sheet, type Wash } from './Sheet';

/**
 * Pages 3 and 4: one day's programme as a centred timeline, then the venue (its address is a
 * link to the map, which the PDF keeps). `showDayNo={false}` hides the "Day 2" caption in the
 * wedding-only PDF, where there is no day 1.
 */
export function DayPage({
  day,
  index,
  label,
  wash,
  showDayNo = true,
}: {
  day: Day;
  index: number;
  label: string;
  wash: Wash;
  showDayNo?: boolean;
}) {
  const { t, L, num, date, time, timeRange } = useI18n();
  const venue = venueOf(day);
  const dense = day.events.length > 4;
  const side = index % 2 === 0 ? 'right' : 'left';

  return (
    <Sheet
      label={label}
      wash={wash}
      className="justify-center"
      art={
        <>
          <Garland
            w={22}
            sw={12}
            side={side}
            className={`top-0 ${side === 'right' ? 'right-[2.5cqi]' : 'left-[2.5cqi]'}`}
            strands={[
              { x: 4, beads: 21 },
              { x: 27, beads: 15 },
              { x: 50, beads: 9, bell: false },
            ]}
          />
          <LotusArt
            ring={false}
            className={`absolute -bottom-[1cqi] w-[17cqi] ${side === 'right' ? '-left-[1.5cqi] -scale-x-100' : '-right-[1.5cqi]'}`}
          />
        </>
      }
    >
      {showDayNo && (
        <p className="pp-small pp-caps flex items-center gap-[1.2cqi] font-semibold text-gold-deep">
          <span className="h-px w-[5cqi] bg-linear-to-r from-transparent to-gold" aria-hidden="true" />
          {t.common.dayN(num(index + 1))}
          <span className="h-px w-[5cqi] bg-linear-to-l from-transparent to-gold" aria-hidden="true" />
        </p>
      )}
      <h2 className="pp-title font-display text-rosewine">{L(day.title)}</h2>
      <p className="pp-body text-forest">{date(day.date, 'long')}</p>
      <p className="pp-small text-ink/65">{L(day.tithi)}</p>

      <Rule className={`w-[30cqi] ${dense ? 'my-[1cqi]' : 'my-[1.8cqi]'}`} />

      <ol className="relative w-full max-w-[74cqi]">
        {/* the thread through the arches */}
        <span className="absolute bottom-[2cqi] left-1/2 top-[2cqi] w-px -translate-x-1/2 bg-gold/45" aria-hidden="true" />
        {day.events.map((e) => (
          <li key={e.id} className={`relative grid grid-cols-[1fr_auto_1fr] items-center gap-x-[3cqi] ${dense ? 'py-[0.45cqi]' : 'py-[1.1cqi]'}`}>
            <span className={`text-right font-semibold text-gold-deep ${dense ? 'pp-small' : 'pp-body'}`}>{e.endTime ? timeRange(e.time, e.endTime) : time(e.time)}</span>
            <ArchIcon icon={e.icon} className={dense ? 'h-[6cqi] w-[4.8cqi]' : 'h-[7.4cqi] w-[5.9cqi]'} />
            <span className="text-left">
              <span className={`block font-display text-rosewine ${dense ? 'pp-lead' : 'pp-lead-lg'}`}>{L(e.name)}</span>
              {e.note && <span className="pp-micro block text-forest">{L(e.note)}</span>}
            </span>
          </li>
        ))}
      </ol>

      <div className={`relative w-full max-w-[66cqi] border border-gold/70 bg-ivory/80 px-[3cqi] ${dense ? 'mt-[1.4cqi] py-[1cqi]' : 'mt-[2.2cqi] py-[1.4cqi]'}`}>
        <span className="pointer-events-none absolute inset-[0.5cqi] border border-gold/35" aria-hidden="true" />
        <p className="pp-micro pp-caps font-semibold text-gold-deep">{L(venue.label)}</p>
        <p className="pp-lead font-display text-rosewine">{L(venue.name)}</p>
        <a href={mapsLink(venue)} className="pp-small block text-ink/75 underline decoration-gold/50 underline-offset-[0.5cqi]">
          {L(venue.address)}
        </a>
      </div>
    </Sheet>
  );
}
