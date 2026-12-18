import { Fragment } from 'react';
import { GoldRule } from '../../assets/svg/botanicals';
import { Diya } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { DevMissing, FadeIn, SectionHeading } from './common';

/** "દિવ્ય આશીષ": late elders, remembered quietly under a still diya. Hidden while the list is empty. */
export function BlessingsSection() {
  const { t, L } = useI18n();
  const names = wedding.blessings;
  if (names.length === 0 && !import.meta.env.DEV) return null;

  return (
    <section id="blessings" aria-labelledby="blessings-title" className="wash-c fade-t fade-b section-pad py-16 sm:py-20 md:py-24">
      <FadeIn className="mb-2 flex justify-center">
        <Diya still className="size-12 opacity-90" />
      </FadeIn>
      <SectionHeading id="blessings" title={t.blessings.heading} subtitle={t.blessings.subheading} />
      {names.length === 0 ? (
        <DevMissing what={t.blessings.heading} />
      ) : (
        <FadeIn className="mx-auto max-w-[42rem] text-center">
          {/* one name per line, a small gold diamond between them, like a printed remembrance */}
          <ul className="flex flex-col items-center">
            {names.map((n, i) => (
              <Fragment key={n.en}>
                {i > 0 && <li aria-hidden="true" className="q-sep my-3" />}
                <li className="font-display text-[clamp(1.1rem,4.2vw,1.3rem)] leading-(--lh-display) text-forest text-balance">{L(n)}</li>
              </Fragment>
            ))}
          </ul>
          <GoldRule className="mt-10" />
        </FadeIn>
      )}
    </section>
  );
}
