import { LotusArt } from '../../assets/svg/botanicals';
import { Ganesh, Kalash } from '../../assets/svg/ornaments';
import { wedding, type Person } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { FadeIn, Hairline, SECTION, SectionHeading, TEXT_COL } from './common';

/**
 * A guest name that already carries an honorific ("શ્રી રમેશભાઈ", "Shri Ramesh", "Mrs. Patel"):
 * the greeting then drops its own "શ્રી" (same rule as the landing page).
 */
const HONORIFIC = /^\s*(?:શ્રી|श्री|(?:shri|shree|sri|smt|mr|mrs|ms|dr)(?:\.|\s|$))/i;

/** Parentage in rosewine, then the name large in forest (script in English). */
function NameBlock({ parentage, person }: { parentage: string; person: Person }) {
  const { L, lang } = useI18n();
  const en = lang === 'en';
  const prefix = L(person.prefix);
  return (
    <div>
      <p
        className={`mx-auto max-w-[19.5rem] text-balance text-rosewine ${
          en ? 'font-latin text-[1.17rem] italic leading-[1.45]' : 'font-body text-[clamp(0.96rem,3.7vw,1.06rem)] leading-[1.8]'
        }`}
      >
        {parentage}
      </p>
      <p
        className={`text-forest ${
          en ? 'mt-1 font-script text-[clamp(3.6rem,17vw,5.2rem)] leading-[1.15]' : 'mt-1 font-display text-[clamp(2.45rem,11.6vw,3.6rem)] leading-[1.45]'
        }`}
      >
        {prefix && <span className="text-[0.66em]">{prefix} </span>}
        {L(person.name)}
      </p>
    </div>
  );
}

/** Small gold corner bracket of the printed card. */
function Corner({ className }: { className: string }) {
  return (
    <span aria-hidden="true" className={`pointer-events-none absolute size-5 border-gold/50 sm:size-6 ${className}`}>
      <span className="absolute -left-[3px] -top-[3px] block size-1.5 rotate-45 bg-gold" />
    </span>
  );
}

/**
 * The heart of the kankotri: blessing, both parents, the two names joined by "સંગે", and the
 * request to come. Laid out like the printed card: a fine gold frame, the mangal kalash
 * parting its top edge, corner brackets and everything centred.
 */
function Kankotri() {
  const { t, L, lang } = useI18n();
  const en = lang === 'en';
  const { invitation, couple, brideFamily } = wedding;
  return (
    <FadeIn className="relative mx-auto mt-16 max-w-[36rem] sm:mt-20">
      <div className="relative bg-ivory/70 px-5 pb-12 pt-14 text-center xs:px-7 sm:px-12 sm:pb-14 sm:pt-16">
        {/* frame: sides, a top edge parted by the kalash, a bottom edge parted by three beads */}
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 border-x border-gold/55" />
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 flex -translate-y-1/2 items-center">
          <span className="h-px flex-1 bg-gold/55" />
          <Kalash className="mx-3 h-12 w-10 shrink-0" />
          <span className="h-px flex-1 bg-gold/55" />
        </span>
        <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 flex translate-y-1/2 items-center">
          <span className="h-px flex-1 bg-gold/55" />
          <span className="mx-3 flex items-center gap-1.5">
            <span className="block size-1 rotate-45 bg-gold/80" />
            <span className="block size-2 rotate-45 border border-gold" />
            <span className="block size-1 rotate-45 bg-gold/80" />
          </span>
          <span className="h-px flex-1 bg-gold/55" />
        </span>
        <Corner className="left-2 top-2 border-l border-t" />
        <Corner className="right-2 top-2 rotate-90 border-l border-t" />
        <Corner className="bottom-2 right-2 rotate-180 border-l border-t" />
        <Corner className="bottom-2 left-2 -rotate-90 border-l border-t" />

        <p
          className={`mx-auto max-w-[25rem] text-balance text-ink/80 ${
            en ? 'font-latin text-[1.2rem] leading-[1.55]' : 'font-body text-[clamp(1rem,3.9vw,1.12rem)] leading-[1.9]'
          }`}
        >
          {L(invitation.request)}
        </p>

        <Hairline diamond className="mx-auto my-7 w-28 sm:my-8" />

        <NameBlock parentage={L(invitation.brideParentage)} person={couple.bride} />
        <p className="mx-auto my-3 w-44 sm:my-4">
          <Hairline>
            <span className={`shrink-0 text-gold-deep ${en ? 'font-script text-[2.1rem] leading-[1.1]' : 'font-display text-[1.05rem] leading-[1.7]'}`}>
              {t.hero.with}
            </span>
          </Hairline>
        </p>
        <NameBlock parentage={L(invitation.groomParentage)} person={couple.groom} />

        <Hairline diamond className="mx-auto mt-8 w-44 sm:mt-10" />
        <p
          className={`mx-auto mt-6 max-w-[24rem] text-balance text-rosewine ${
            en ? 'font-latin text-[1.3rem] italic leading-[1.45]' : 'font-display text-[clamp(1.06rem,4.1vw,1.25rem)] leading-[1.85]'
          }`}
        >
          {L(invitation.blessingAsk)}
        </p>
        <p className={`mt-4 text-gold-deep ${en ? 'caps-spaced font-latin text-[0.8rem] font-semibold' : 'font-ui text-[0.92rem]'}`}>
          {t.footer.awaiting(L(brideFamily.surname))}
        </p>
      </div>
    </FadeIn>
  );
}

/** "સ્નેહી શ્રી": the invocations around Ganesh, the shloka, the greeting and poem, then the card itself. */
export function PoemSection({ guest }: { guest: string }) {
  const { t, L, lines, lang } = useI18n();
  const en = lang === 'en';
  const [first, ...rest] = wedding.invocations;
  const half = Math.ceil(rest.length / 2);
  const left = rest.slice(0, half);
  const right = rest.slice(half);
  const meaning = L(wedding.shloka.meaning);
  const invClass = `text-rosewine ${en ? 'font-latin text-[1.1rem] leading-[1.6]' : 'font-body text-[clamp(0.95rem,3.6vw,1.04rem)] leading-[1.85]'}`;

  const greet = HONORIFIC.test(guest) ? t.card.dear : t.poem.heading;
  const title = guest ? (
    <>
      {greet}{' '}
      <span className="whitespace-nowrap font-script font-normal normal-case tracking-normal text-rosewine [font-size:1.15em]">{guest}</span>
    </>
  ) : (
    t.card.guestGeneric
  );

  return (
    <section id="invitation" aria-labelledby="invitation-title" className={`${SECTION} wash-b fade-t fade-b overflow-hidden`}>
      <LotusArt ring={false} className="pointer-events-none absolute bottom-[3%] left-[1%] hidden w-[190px] opacity-95 lg:block xl:left-[4%] xl:w-[240px]" />
      <LotusArt ring={false} className="pointer-events-none absolute bottom-[3%] right-[1%] hidden w-[190px] -scale-x-100 opacity-95 lg:block xl:right-[4%] xl:w-[240px]" />

      <div className="relative text-center">
        {/* Invocations around Ganesh: flanking him on wide screens, stacked under him on phones. */}
        <FadeIn className="mx-auto max-w-[50rem]">
          <div className="grid items-center md:grid-cols-[1fr_auto_1fr] md:gap-x-8">
            <div className="order-2 md:order-1 md:text-right">
              {left.map((inv) => (
                <p key={inv.en} className={invClass}>
                  {L(inv)}
                </p>
              ))}
            </div>
            <div className="order-1 flex flex-col items-center md:order-2">
              <Ganesh className="size-20 text-gold sm:size-24" accent="#C29A45" />
              {first && <p className={`mt-2 ${invClass}`}>{L(first)}</p>}
            </div>
            <div className="order-3 md:text-left">
              {right.map((inv) => (
                <p key={inv.en} className={invClass}>
                  {L(inv)}
                </p>
              ))}
            </div>
          </div>
        </FadeIn>

        {/* The shloka, set like verse; its meaning beneath in Hindi and English. */}
        <FadeIn className={`${TEXT_COL} mt-9 sm:mt-10`}>
          <div lang={lang} className={`text-rosewine ${en ? 'font-latin text-[1.28rem] italic leading-[1.55]' : 'font-display text-[clamp(1.08rem,4.3vw,1.32rem)] leading-[1.95]'}`}>
            {lines(wedding.shloka.lines).map((line) => (
              <p key={line} className="poem-line">
                {line}
              </p>
            ))}
          </div>
          {meaning && (
            <p
              className={`mx-auto mt-3 max-w-[30rem] text-pretty text-ink/65 ${
                en ? 'font-latin text-[1.08rem] italic leading-[1.5]' : 'font-body text-[0.95rem] leading-[1.8]'
              }`}
            >
              {meaning}
            </p>
          )}
        </FadeIn>

        {/* The greeting is the section heading; the poem reads as the letter's opening. */}
        <div className={`${TEXT_COL} mt-16 sm:mt-20`}>
          <SectionHeading id="invitation" title={title} className="!mb-7 sm:!mb-9" />
          <FadeIn>
            <div className={`text-ink/85 ${en ? 'space-y-3 font-latin text-[1.22rem] leading-[1.5]' : 'space-y-1.5 font-body text-[clamp(1rem,3.95vw,1.16rem)] leading-[1.85]'}`}>
              {lines(wedding.poem).map((line) => (
                <p key={line} className="poem-line">
                  {line}
                </p>
              ))}
            </div>
          </FadeIn>
        </div>

        <Kankotri />
      </div>
    </section>
  );
}
