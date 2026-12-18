import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { DevMissing, FadeIn, SectionHeading } from './common';

/** On phones, how many names show before "show all" (the first, centred name included). */
const PREVIEW = 8;

/**
 * "આગમનના અભિલાષી": the family list as on the card. The first name (the family's eldest) gets a
 * centred line of its own; the rest follow in two balanced columns from md up (read down, then
 * across, so card order holds) with a gold hairline between. On phones it is one column and the
 * tail folds away. Hidden while empty.
 */
export function FamilyListSection() {
  const { t, L, num } = useI18n();
  const [all, setAll] = useState(false);
  const names = wedding.familyList;
  if (names.length === 0 && !import.meta.env.DEV) return null;
  const [eldest, ...rest] = names;
  const long = names.length > PREVIEW;

  return (
    <section id="family" aria-labelledby="family-title" className="wash-c fade-t fade-b section-pad py-16 sm:py-20 md:py-24">
      <SectionHeading id="family" title={t.familyList.heading} subtitle={t.familyList.subheading} />
      {!eldest ? (
        <DevMissing what={t.familyList.heading} />
      ) : (
        <FadeIn className="mx-auto max-w-[56rem] text-center">
          <p className="mx-auto max-w-[36rem] font-display text-[clamp(1.12rem,4.3vw,1.35rem)] leading-(--lh-display) text-forest text-balance">
            {L(eldest)}
          </p>
          <span aria-hidden="true" className="q-sep mb-4 mt-5" />

          <ul
            id="family-list"
            className="md:columns-2 md:gap-x-14 md:[column-rule:1px_solid_rgb(199_154_59/0.35)]"
          >
            {rest.map((n, i) => (
              <li
                key={`${n.en}-${i}`}
                // Set like the eldest's name above: display serif in forest, a step smaller.
                className={`break-inside-avoid py-1.5 font-display text-[clamp(1.02rem,3.9vw,1.18rem)] leading-(--lh-display) text-forest text-balance ${
                  !all && i + 1 >= PREVIEW ? 'hidden md:block' : ''
                } ${n.startsColumn ? 'md:[break-before:column]' : ''}`}
              >
                {L(n)}
              </li>
            ))}
          </ul>
          {long && (
            <div className="mt-5 md:hidden">
              <button type="button" aria-expanded={all} aria-controls="family-list" onClick={() => setAll((v) => !v)} className="q-link">
                {all ? t.familyList.showLess : t.familyList.showAll(num(names.length))}
                <ChevronDown aria-hidden="true" className={`transition-transform duration-300 ${all ? 'rotate-180' : ''}`} />
              </button>
            </div>
          )}
        </FadeIn>
      )}
    </section>
  );
}
