import { wedding, type Family } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { FadeIn, GRID_COL, Hairline, SECTION, SectionHeading } from './common';

/** Two gold rings linked together: the two families joined. */
function Rings({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 30" className={className} aria-hidden="true" fill="none" stroke="#C29A45" strokeWidth={1.3}>
      <circle cx="18" cy="16" r="10.5" />
      <circle cx="30" cy="16" r="10.5" />
      <path d="M24 0.8 L26 3.6 L24 6.4 L22 3.6Z" fill="#C29A45" stroke="none" />
    </svg>
  );
}

/** One family, set like a page of the card: side, family name, parents, then home and native place. */
function FamilyColumn({ side, family, delay }: { side: string; family: Family; delay: number }) {
  const { t, L, lang } = useI18n();
  const en = lang === 'en';
  const label = en ? 'caps-spaced font-ui text-[11px] font-semibold' : 'font-ui text-[0.9rem]';
  const body = en ? 'font-latin text-[1.2rem] leading-[1.45]' : 'font-body text-[clamp(1rem,3.8vw,1.07rem)] leading-[1.8]';
  return (
    <FadeIn delay={delay} className="mx-auto w-full max-w-[24rem] text-center">
      <p className={`text-rosewine ${label}`}>{side}</p>
      <h3
        className={`mt-1 text-forest ${
          en ? 'font-latin text-[clamp(1.9rem,7vw,2.35rem)] font-medium leading-[1.25]' : 'font-display text-[clamp(1.75rem,6.6vw,2.2rem)] leading-[1.55]'
        }`}
      >
        {t.families.familyOf(L(family.surname))}
      </h3>
      <Hairline diamond className="mx-auto mt-3 w-28" />

      <dl className={`text-ink/85 ${body}`}>
        <div className="mt-5">
          <dt className={`mb-1 text-gold-deep ${label}`}>{t.families.parents}</dt>
          <dd>{L(family.father)}</dd>
          <dd>{L(family.mother)}</dd>
        </div>
        <Hairline className="mx-auto mt-6 w-full max-w-[18rem]" />
        <div className="mt-5 grid grid-cols-2 gap-x-4">
          <div>
            <dt className={`mb-0.5 text-gold-deep ${label}`}>{t.families.village}</dt>
            <dd className="text-balance">{L(family.village)}</dd>
          </div>
          <div>
            <dt className={`mb-0.5 text-gold-deep ${label}`}>{t.families.residence}</dt>
            <dd className="text-balance">{L(family.residence)}</dd>
          </div>
        </div>
      </dl>
    </FadeIn>
  );
}

/** "બે પરિવાર": the bride's and the groom's families, joined by a pair of gold rings. */
export function FamiliesSection() {
  const { t } = useI18n();
  return (
    <section id="families" aria-labelledby="families-title" className={`${SECTION} wash-a fade-t fade-b`}>
      <SectionHeading id="families" title={t.families.heading} subtitle={t.families.subheading} />
      <div className={`${GRID_COL} grid md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] md:gap-x-10 lg:gap-x-16`}>
        <FamilyColumn side={t.families.bride} family={wedding.brideFamily} delay={0} />

        {/* the join: a horizontal hairline on phones, a vertical one on wide screens */}
        <div aria-hidden="true" className="mx-auto my-10 flex w-full max-w-[16rem] items-center gap-3 md:my-0 md:h-full md:w-auto md:max-w-none md:flex-col">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-gold/70 md:h-auto md:w-px md:bg-gradient-to-b" />
          <Rings className="w-11 shrink-0" />
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-gold/70 md:h-auto md:w-px md:bg-gradient-to-t" />
        </div>

        <FamilyColumn side={t.families.groom} family={wedding.groomFamily} delay={0.12} />
      </div>
    </section>
  );
}
