import { ArrowDown } from 'lucide-react';
import { m } from 'motion/react';
import { wedding, type Day, type Lang } from '../../data/wedding';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { useI18n } from '../../i18n';
import { Countdown } from '../Countdown';
import { FloatingPetals } from '../Petals';
import { FadeIn, Hairline, SECTION, SectionHeading } from './common';

const EASE = [0.22, 0.8, 0.24, 1] as const;

const parse = (iso: string) => {
  const [y = 0, mo = 1, d = 1] = iso.split('-').map(Number);
  return { y, mo, d, dow: new Date(Date.UTC(y, mo - 1, d)).getUTCDay() };
};

/** The main wedding day gets the stronger mark (gold ring); the other day sits on the pill alone. */
const isMain = (day: Day) => day.date === wedding.weddingDate;

/**
 * Reads the printed tithi, e.g. "સંવત ૨૦૮૩ ના પોષ વદ ૧૧ ને મંગળવાર", into its parts:
 * the Samvat year, the Hindu month and the short tithi ("પોષ વદ ૧૧"). Null if the text has
 * another shape; the calendar then simply leaves those lines out.
 */
const TITHI: Record<Lang, RegExp> = {
  gu: /સંવત\s+([૦-૯0-9]+)\s+ના\s+(\S+)\s+((?:વદ|સુદ)(?:\s*\/\s*(?:વદ|સુદ))?\s+[૦-૯0-9]+)/,
  hi: /संवत\s+([०-९0-9]+),?\s+(\S+)\s+((?:वद|सुद)(?:\s*\/\s*(?:वद|सुद))?\s+[०-९0-9]+)/,
  en: /Samvat\s+([0-9]+),?\s+([A-Za-z]+)\s+((?:Vad|Sud)(?:\s*\/\s*(?:Vad|Sud))?\s+[0-9]+)/i,
};
function readTithi(text: string, lang: Lang) {
  const match = TITHI[lang].exec(text);
  if (!match) return null;
  const [, year = '', month = '', paksha = ''] = match;
  return { year, month, short: `${month} ${paksha}` };
}

/**
 * The wedding month as an engraved calendar table: initials in gold, quiet serif numerals, and
 * the celebration days joined by one soft sage pill that draws itself in from the left. The
 * wedding day also wears a fine gold ring. Each marked day names its date and title for
 * screen readers.
 */
function MonthCalendar() {
  const { t, L, num, lang } = useI18n();
  const en = lang === 'en';
  const first = wedding.days[0];
  if (!first) return null;
  const { y, mo } = parse(first.date);
  const lead = new Date(Date.UTC(y, mo - 1, 1)).getUTCDay();
  const length = new Date(Date.UTC(y, mo, 0)).getUTCDate();
  const marked = new Map<number, Day>();
  for (const day of wedding.days) {
    const p = parse(day.date);
    if (p.y === y && p.mo === mo) marked.set(p.d, day);
  }
  const samvat = readTithi(L(first.tithi), lang);

  const cells: (number | null)[] = [...Array.from({ length: lead }, () => null), ...Array.from({ length }, (_, i) => i + 1)];
  while (cells.length % 7) cells.push(null);
  const weeks = Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
  // Order of each marked day within its run, so the pill draws left to right in one stroke.
  let run = 0;

  const numeral = lang === 'gu' ? 'font-body text-[1.06rem]' : 'font-latin text-[1.2rem]';

  return (
    <table className="mx-auto w-full max-w-[22rem] table-fixed border-collapse text-center sm:max-w-[25rem]">
      <caption className="pb-4">
        <span className={`block text-forest ${en ? 'caps-spaced font-latin text-[1.35rem] font-medium leading-[1.4]' : 'font-display text-[clamp(1.45rem,5.6vw,1.75rem)] leading-[1.6]'}`}>
          {t.common.months[mo - 1]} {num(y)}
        </span>
        {samvat && (
          <span className={`mt-0.5 block text-gold-deep ${en ? 'font-latin text-[1.02rem] italic leading-[1.5]' : 'font-ui text-[0.86rem]'}`}>
            {t.hero.samvat(samvat.year, samvat.month)}
          </span>
        )}
      </caption>
      <thead>
        <tr className="border-b border-gold/45">
          {t.hero.weekdayInitials.map((w, i) => (
            <th key={i} scope="col" className={`pb-2 font-normal text-gold-deep ${en ? 'font-ui text-[11px] font-semibold tracking-[0.12em]' : 'font-ui text-[0.9rem]'}`}>
              <span aria-hidden="true" title={t.common.weekdays[i]}>
                {w}
              </span>
              <span className="sr-only">{t.common.weekdays[i]}</span>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        <tr aria-hidden="true">
          <td colSpan={7} className="h-2.5 p-0" />
        </tr>
        {weeks.map((week, wi) => (
          <tr key={wi}>
            {week.map((d, ci) => {
              if (d === null) return <td key={`e${ci}`} className="h-11 p-0 sm:h-12" />;
              const day = marked.get(d);
              if (!day) {
                run = 0;
                return (
                  <td key={d} className={`cal-num h-11 p-0 text-ink/55 sm:h-12 ${numeral}`}>
                    {num(d)}
                  </td>
                );
              }
              const prev = ci > 0 && marked.has(d - 1);
              const next = ci < 6 && marked.has(d + 1);
              const shape = prev && next ? 'inset-x-0' : prev ? 'left-0 right-[9%] rounded-r-full' : next ? 'left-[9%] right-0 rounded-l-full' : 'inset-x-[9%] rounded-full';
              const order = prev ? run + 1 : 0;
              run = order;
              const main = isMain(day);
              const { dow } = parse(day.date);
              return (
                <td key={d} className="relative h-11 p-0 sm:h-12">
                  <m.span
                    aria-hidden="true"
                    className={`absolute inset-y-[5px] block origin-left bg-sage/45 ${shape}`}
                    initial={{ scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                    transition={{ duration: 0.38, delay: 0.35 + order * 0.36, ease: next ? 'easeIn' : EASE }}
                  />
                  {main && (
                    <m.span
                      aria-hidden="true"
                      className="absolute inset-0 m-auto block size-[2.15rem] rounded-full ring-1 ring-gold sm:size-[2.4rem]"
                      initial={{ opacity: 0, scale: 0.6 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, margin: '0px 0px -40px 0px' }}
                      transition={{ duration: 0.5, delay: 0.5 + order * 0.36 + 0.3, ease: EASE }}
                    >
                      <span className="absolute -top-[3px] left-1/2 block size-1.5 -translate-x-1/2 rotate-45 bg-gold" />
                    </m.span>
                  )}
                  <span aria-hidden="true" className={`cal-num relative font-semibold ${main ? 'text-rosewine' : 'text-forest'} ${numeral}`}>
                    {num(d)}
                  </span>
                  <span className="sr-only">
                    {`${t.common.weekdays[dow]}, ${num(d)} ${t.common.months[mo - 1]} ${num(y)}: ${L(day.title)}`}
                  </span>
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
      <tfoot aria-hidden="true">
        <tr>
          <td colSpan={7} className="p-0 pt-3">
            <Hairline />
          </td>
        </tr>
      </tfoot>
    </table>
  );
}

/**
 * One day as a stub under the calendar: a large numeral, month and weekday, what the day holds
 * and its tithi. Tapping it opens that day in the programme below.
 */
function DateStub({ day }: { day: Day }) {
  const { t, L, num, lang } = useI18n();
  const en = lang === 'en';
  const { d, mo, dow } = parse(day.date);
  const tithi = readTithi(L(day.tithi), lang);
  const open = () => {
    window.dispatchEvent(new CustomEvent('pm:select-day', { detail: { day: day.id } }));
    scrollToSection('events');
  };
  return (
    <button type="button" onClick={open} className="group flex h-full w-full flex-col items-center rounded-md px-1.5 pb-1 text-center">
      <span
        className={`cal-num block text-rosewine ${
          lang === 'gu' ? 'font-body text-[clamp(3.5rem,15vw,4.75rem)] leading-[1.3]' : 'font-latin text-[clamp(3.9rem,17vw,5.4rem)] font-normal leading-[1.05]'
        }`}
      >
        {num(d)}
      </span>
      {/* English month + weekday would not fit in caps on a phone; the month is in the calendar caption. */}
      <span className={`block text-forest ${en ? 'caps-spaced font-latin text-[0.85rem] font-semibold leading-[1.6]' : 'font-display text-[0.98rem] leading-[1.7]'}`}>
        {en ? t.common.weekdays[dow] : `${t.common.months[mo - 1]} · ${t.common.weekdays[dow]}`}
      </span>
      <span className="my-2 block h-px w-10 bg-gold/55" aria-hidden="true" />
      <span className={`block max-w-[12rem] text-balance text-ink/80 ${en ? 'font-latin text-[1.12rem] italic leading-[1.35]' : 'font-body text-[0.95rem] leading-[1.75]'}`}>
        {L(day.title)}
      </span>
      {tithi && (
        <span className={`mt-1 block text-gold-deep ${en ? 'font-latin text-[0.98rem] leading-[1.4]' : 'font-ui text-[0.82rem]'}`}>{tithi.short}</span>
      )}
      <span className="mt-auto inline-flex min-h-8 items-center gap-1 pt-3 font-ui text-[12.5px] text-rosewine/80 underline decoration-gold/45 underline-offset-[5px] transition-colors group-hover:text-rosewine group-hover:decoration-rosewine/50">
        {t.hero.seeDay}
        <ArrowDown aria-hidden="true" className="size-3.5 transition-transform group-hover:translate-y-0.5" />
      </span>
    </button>
  );
}

/**
 * "મંગલ દિવસો": the wedding month as a calendar with both days joined by a sage pill, the two
 * days as stubs (left and right of the calendar on wide screens, beneath it on phones), and the
 * live countdown. A few petals drift through the section.
 */
export function DatesSection() {
  const { t } = useI18n();
  const [day1, day2, ...more] = wedding.days;
  return (
    <section id="dates" aria-labelledby="dates-title" className={`${SECTION} wash-c fade-t fade-b overflow-hidden`}>
      <FloatingPetals count={6} fixed={false} />
      <SectionHeading id="dates" title={t.hero.datesTitle} />

      <div className="relative mx-auto grid max-w-[34rem] grid-cols-2 gap-y-9 lg:max-w-[60rem] lg:grid-cols-[minmax(0,1fr)_minmax(0,25rem)_minmax(0,1fr)] lg:gap-x-10">
        <FadeIn className="col-span-2 lg:order-2 lg:col-span-1 lg:self-center">
          <MonthCalendar />
        </FadeIn>
        {day1 && (
          <FadeIn delay={0.15} className="lg:order-1 lg:self-start lg:pt-14">
            <DateStub day={day1} />
          </FadeIn>
        )}
        {day2 && (
          <FadeIn delay={0.25} className="relative lg:order-3 lg:self-start lg:pt-14">
            <span aria-hidden="true" className="absolute inset-y-6 left-0 w-px bg-gradient-to-b from-transparent via-gold/60 to-transparent lg:hidden" />
            <DateStub day={day2} />
          </FadeIn>
        )}
        {more.map((day) => (
          <FadeIn key={day.id} delay={0.3} className="lg:order-4 lg:self-start lg:pt-14">
            <DateStub day={day} />
          </FadeIn>
        ))}
      </div>

      <Hairline diamond className="relative mx-auto my-10 w-40 sm:my-12" />
      <FadeIn className="relative">
        <Countdown />
      </FadeIn>
    </section>
  );
}
