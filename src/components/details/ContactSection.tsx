import { Fragment } from 'react';
import { Phone } from 'lucide-react';
import { GoldRule, LotusArt } from '../../assets/svg/botanicals';
import { Ganesh } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { prettyPhone } from '../../lib/share';
import { FadeIn, SectionHeading } from './common';

/** "નિમંત્રક": the inviter, set like the card's closing block, with tap-to-call numbers. */
export function ContactSection() {
  const { t, L } = useI18n();
  const { inviter } = wedding;

  return (
    <section id="contact" aria-labelledby="contact-title" className="wash-b fade-t fade-b section-pad overflow-hidden py-16 sm:py-20 md:py-24">
      {/* a quiet lotus beside the text on wide screens */}
      <LotusArt
        ring
        className="pointer-events-none absolute bottom-0 right-[max(-2rem,calc(50%-44rem))] hidden h-[26rem] w-auto opacity-80 lg:block"
      />
      <SectionHeading id="contact" title={t.contact.heading} subtitle={t.contact.subheading} />

      <FadeIn className="mx-auto max-w-[42rem] text-center">
        <Ganesh className="mx-auto size-12 text-gold-deep" />
        <p className="mt-4 font-display text-[clamp(1.4rem,5vw,1.85rem)] leading-(--lh-display) text-forest text-balance">{L(inviter.name)}</p>
        <address className="mx-auto mt-1 max-w-[24rem] font-body not-italic leading-(--lh-body) text-ink/75 text-pretty">{L(inviter.address)}</address>

        <GoldRule className="my-8" />

        <ul className="flex flex-col items-center gap-1 sm:flex-row sm:justify-center sm:gap-8">
          {inviter.phones.map((p, i) => (
            <Fragment key={p}>
              {i > 0 && <li aria-hidden="true" className="q-sep hidden sm:inline-block" />}
              <li>
                <a
                  href={`tel:+91${p}`}
                  aria-label={t.contact.call(prettyPhone(p))}
                  className="group inline-flex min-h-12 items-center gap-3 px-2 text-rosewine"
                >
                  <Phone aria-hidden="true" className="size-4 text-gold-deep" />
                  <span
                    lang="en"
                    className="font-latin text-[1.7rem] font-medium leading-none tracking-[0.06em] lining-nums tabular-nums underline decoration-gold/45 decoration-1 underline-offset-[7px] group-hover:text-forest group-hover:decoration-gold"
                  >
                    {prettyPhone(p)}
                  </span>
                </a>
              </li>
            </Fragment>
          ))}
        </ul>
      </FadeIn>
    </section>
  );
}
