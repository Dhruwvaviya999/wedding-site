import type { ReactNode } from 'react';
import { m } from 'motion/react';
import { GoldRule, LeafSprig } from '../../assets/svg/botanicals';
import { useI18n } from '../../i18n';

/*
 * ============================================================================
 *  Layout spec for every section of /details (top and bottom halves alike)
 * ============================================================================
 *
 *  Section   <section id=… aria-labelledby={`${id}-title`} className={`${SECTION} wash-a fade-t fade-b`}>
 *            Vertical rhythm py-16 · sm:py-20 · md:py-24, safe-area aware side padding.
 *            Alternate wash-a / wash-b / wash-c down the page (one wash per section).
 *  Heading   <SectionHeading id title subtitle? /> is the first thing in every section (the hero
 *            excepted). It renders the h2 with id `${id}-title`.
 *  Columns   TEXT_COL (max 42rem) for prose and lists; GRID_COL (max 64rem) for grids, cards, maps.
 *  Lines     Gold hairlines (<Hairline />, <GoldRule />) separate things: no boxes, no shadows.
 *  Colour    forest headings · rosewine accents and labels · ink body text · gold for rules and ornaments.
 *  Type      Gujarati / Hindi: never letter-spaced or uppercase, line-height ≥ 1.7 for body text.
 *            Latin labels may use `caps-spaced`. Body copy: font-body; labels and buttons: font-ui.
 *  Motion    <FadeIn> for scroll reveals (transform + opacity only; MotionConfig honours reduced motion).
 */

/** Section box: vertical rhythm plus safe-area side padding. Add a wash and the fades yourself. */
export const SECTION = 'relative px-[max(1.25rem,var(--safe-l),var(--safe-r))] py-16 sm:py-20 md:py-24';
/** A text column: max 42rem, centred. */
export const TEXT_COL = 'mx-auto w-full max-w-[42rem]';
/** A grid column: max 64rem, centred. */
export const GRID_COL = 'mx-auto w-full max-w-[64rem]';

/** Gentle scroll reveal (falls back to a plain fade with reduced motion). */
export function FadeIn({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <m.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ duration: 0.6, ease: [0.22, 0.8, 0.24, 1], delay }}
    >
      {children}
    </m.div>
  );
}

/** Two small leaf sprigs facing each other: the ornament over every heading. */
export function SprigPair({ className = '' }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`flex items-end justify-center gap-1 ${className}`}>
      <LeafSprig flip className="h-8 w-auto -rotate-[18deg] opacity-90" />
      <span className="mb-1 size-1.5 rotate-45 bg-gold" />
      <LeafSprig className="h-8 w-auto rotate-[18deg] opacity-90" />
    </div>
  );
}

/**
 * A gold hairline that fades out at both ends. With `children` (a word or a small ornament) the
 * line parts around it, e.g. `<Hairline>સંગે</Hairline>`; with `diamond` it parts around a gold
 * diamond. Give it a width (`w-40`, `max-w-xs`…) through `className`; it is full width otherwise.
 * Built from spans, so it may sit inside a heading or a paragraph.
 */
export function Hairline({ className = '', children, diamond = false }: { className?: string; children?: ReactNode; diamond?: boolean }) {
  const mid = children ?? (diamond ? <span className="block size-1.5 shrink-0 rotate-45 bg-gold" /> : null);
  if (!mid) {
    return <span aria-hidden="true" className={`block h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent ${className}`} />;
  }
  return (
    <span aria-hidden={children ? undefined : true} className={`flex items-center justify-center gap-3 ${className}`}>
      <span aria-hidden="true" className="block h-px min-w-6 flex-1 bg-gradient-to-r from-transparent to-gold/75" />
      {mid}
      <span aria-hidden="true" className="block h-px min-w-6 flex-1 bg-gradient-to-l from-transparent to-gold/75" />
    </span>
  );
}

/**
 * Section heading (the shared source of truth for every section title): leaf sprigs, the title
 * in forest serif, a gold rule and an optional subtitle in rosewine. `title` may hold markup
 * (e.g. the guest's name in script). `tone` is kept for compatibility; every section is light.
 */
export function SectionHeading({
  id,
  title,
  subtitle,
  className = '',
}: {
  id: string;
  title: ReactNode;
  subtitle?: ReactNode;
  tone?: 'light' | 'dark';
  className?: string;
}) {
  const { lang } = useI18n();
  const en = lang === 'en';
  return (
    <FadeIn className={`mx-auto mb-10 max-w-[42rem] text-center sm:mb-12 md:mb-14 ${className}`}>
      <SprigPair className="mb-2" />
      <h2
        id={`${id}-title`}
        className={`text-balance font-display text-forest ${
          en ? 'caps-spaced text-[clamp(1.45rem,5vw,2.15rem)] leading-[1.35]' : 'text-[clamp(1.8rem,6.2vw,2.6rem)] leading-[1.6]'
        }`}
      >
        {title}
      </h2>
      <GoldRule className="mt-3" />
      {subtitle && (
        <p
          className={`mx-auto mt-4 max-w-[34rem] text-pretty text-rosewine/90 ${
            en ? 'font-latin text-[1.2rem] italic leading-[1.5]' : 'font-body text-[clamp(1rem,3.6vw,1.1rem)] leading-[1.8]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </FadeIn>
  );
}

/** A dashed note shown only in development when a list from the card is still empty. */
export function DevMissing({ what }: { what: string }) {
  const { t } = useI18n();
  if (!import.meta.env.DEV) return null;
  return (
    <p className="mx-auto max-w-xl rounded-2xl border-2 border-dashed border-gold/70 bg-ivory/70 p-4 text-center font-ui text-sm text-rosewine">
      {t.dev.missingList(what)}
    </p>
  );
}
