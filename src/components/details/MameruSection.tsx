import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { FadeIn, SECTION, SectionHeading, TEXT_COL } from './common';

/**
 * "મામેરૂ": the card's maternal-family page as three short pieces, one under the other: the
 * welcome verse, who brings the mameru, and the children's "sweet call" with their names as a
 * signature. Every heading is the shared <SectionHeading/> (the same as "The Celebrations"), and
 * the lines are set like the poem on the invitation. Hidden while the list is empty.
 */
export function MameruSection() {
  const { L, lines, lang } = useI18n();
  const en = lang === 'en';
  const pieces = wedding.mameru;
  const first = pieces[0];
  if (!first) return null;

  return (
    <section id="mameru" aria-labelledby={`mameru-${first.id}-title`} className={`${SECTION} wash-b fade-t fade-b`}>
      <div className={`${TEXT_COL} text-center`}>
        {pieces.map((piece, i) => (
          <div key={piece.id} className={i > 0 ? 'mt-16 sm:mt-20' : ''}>
            <SectionHeading id={`mameru-${piece.id}`} title={L(piece.title)} className="!mb-7 sm:!mb-9" />
            <FadeIn>
              <div
                className={`text-ink/85 ${
                  en ? 'space-y-3 font-latin text-[1.22rem] leading-[1.5]' : 'space-y-1.5 font-body text-[clamp(1rem,3.95vw,1.16rem)] leading-[1.85]'
                }`}
              >
                {lines(piece.lines).map((line) => (
                  <p key={line} className="poem-line">
                    {line}
                  </p>
                ))}
              </div>
              {piece.signature && (
                <p
                  className={`mt-6 text-rosewine ${
                    en ? 'font-script text-[clamp(1.9rem,7vw,2.4rem)] leading-[1.2]' : 'font-display text-[clamp(1.12rem,4.3vw,1.35rem)] leading-[1.8]'
                  }`}
                >
                  <span aria-hidden="true" className="mr-2 text-gold">
                    —
                  </span>
                  {L(piece.signature)}
                </p>
              )}
            </FadeIn>
          </div>
        ))}
      </div>
    </section>
  );
}
