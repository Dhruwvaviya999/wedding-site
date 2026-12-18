import type { ReactNode } from 'react';
import { EventGlyph } from '../../assets/svg/eventIcons';
import type { EventIcon } from '../../data/wedding';

export type Wash = 'a' | 'b' | 'c' | 'd';

/**
 * One square page of the print document: ivory paper, watercolour washes, a thin gold
 * double frame, optional artwork (garland, lotus…) and the centred content.
 * Keeps the `print-page` class so the page-capture scripts can find each page.
 */
export function Sheet({
  label,
  wash,
  art,
  children,
  className = '',
}: {
  label: string;
  wash: Wash;
  art?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className="print-page pp-page" aria-label={label}>
      <div className={`pp-wash pp-wash-${wash}`} aria-hidden="true" />
      <div className="pp-frame" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
      {art && (
        <div className="pointer-events-none absolute inset-0 z-2" aria-hidden="true">
          {art}
        </div>
      )}
      <div className={`pp-content absolute inset-[7cqi] z-3 flex flex-col items-center text-center ${className}`}>{children}</div>
    </section>
  );
}

/** Thin gold rule with a diamond in the middle, sized in page units. */
export function Rule({ className = 'w-[30cqi]' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-[1.1cqi] ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-linear-to-r from-transparent to-gold" />
      <span className="size-[0.85cqi] rotate-45 bg-gold" />
      <span className="h-px flex-1 bg-linear-to-l from-transparent to-gold" />
    </div>
  );
}

/** "2027-02-03" → ["03", "02", "2027"] for the spaced "03 · 02 · 2027" date. */
export function dateParts(iso: string): [string, string, string] {
  const [y = '', m = '', d = ''] = iso.split('-');
  return [d, m, y];
}

/** Weekday name of an ISO date in the active language. */
export function weekdayOf(iso: string, weekdays: readonly string[]): string {
  const [y = 0, m = 1, d = 1] = iso.split('-').map(Number);
  return weekdays[new Date(Date.UTC(y, m - 1, d)).getUTCDay()] ?? '';
}

/** Small letter-spaced Latin caption, e.g. "POOJA & MAYUR". Always English. */
export function Caps({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <p lang="en" className={`pp-caps pp-caps-c ${className}`}>
      {children}
    </p>
  );
}

/** A ritual icon inside a thin gold arch (used in the day programmes). */
export function ArchIcon({ icon, className = 'h-[6.6cqi] w-[5.3cqi]' }: { icon: EventIcon; className?: string }) {
  return (
    <span className={`relative grid shrink-0 place-items-center ${className}`}>
      <svg viewBox="0 0 56 70" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
        <path d="M2.5 69 V29 C2.5 16 13 7 28 1.5 C43 7 53.5 16 53.5 29 V69 Z" fill="#FFFDF8" fillOpacity={0.92} stroke="#C79A3B" strokeWidth={1.3} />
        <path d="M7 69 V30.5 C7 19.5 15.5 11.5 28 6.6 C40.5 11.5 49 19.5 49 30.5 V69" stroke="#C79A3B" strokeOpacity={0.55} strokeWidth={0.7} />
        <circle cx="28" cy="1.6" r="1.6" fill="#C79A3B" />
      </svg>
      <EventGlyph icon={icon} className="relative mt-[1.5cqi] h-[52%] w-[64%] text-rosewine" />
    </span>
  );
}
