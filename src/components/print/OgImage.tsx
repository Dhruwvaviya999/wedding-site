import { LotusArt, Monogram } from '../../assets/svg/botanicals';
import washMint from '../../assets/wash/wash-mint.webp';
import washSage from '../../assets/wash/wash-sage.webp';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Garland } from './Garland';
import { dateParts, weekdayOf } from './Sheet';

/**
 * 1200 × 630 link-preview image (WhatsApp, Facebook, X), captured from #og by scripts/build-og.ts.
 * The essentials sit in the middle 630 px, so a square crop still shows names and date.
 */
export function OgImage() {
  const { t, L, lang } = useI18n();
  const { bride, groom } = wedding.couple;
  const hall = wedding.venues.hall;
  const [d, m, y] = dateParts(wedding.weddingDate);
  const weekday = weekdayOf(wedding.weddingDate, t.common.weekdays);

  return (
    <div
      id="og"
      className="pp-og relative h-[630px] w-[1200px] overflow-hidden bg-ivory text-center"
      style={{
        backgroundImage: `url(${washMint}), url(${washSage}), url(${washSage})`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: '-260px -300px, 760px 120px, 330px 380px',
        backgroundSize: '820px, 760px, 560px',
        // 1cqi = 12px, so the page-sized artwork (garland) can be reused here.
        containerType: 'size',
      }}
    >
      {/* thin gold double frame */}
      <div className="pointer-events-none absolute inset-[18px] border border-gold/85" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-[25px] border border-gold/45" aria-hidden="true" />

      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Garland
          w={27}
          className="left-[30px] top-0"
          strands={[
            { x: 2, beads: 20 },
            { x: 18, beads: 29 },
            { x: 34, beads: 14, bell: false },
            { x: 50, beads: 23 },
            { x: 66, beads: 10, bell: false },
          ]}
        />
        <LotusArt className="absolute -bottom-[10px] right-[18px] w-[330px]" />
      </div>

      <div className="absolute inset-y-0 left-1/2 flex w-[640px] -translate-x-1/2 flex-col items-center justify-center">
        <Monogram first={bride.name.en.charAt(0)} second={groom.name.en.charAt(0)} className="h-[150px] w-[150px]" />
        <p className="mt-1 font-display text-[34px] leading-[1.7] text-rosewine">{t.common.shubhVivah}</p>
        <p className="flex items-baseline gap-5 font-display text-[60px] font-semibold leading-[1.6] text-forest">
          {L(bride.name)}
          <span className="font-script text-[48px] font-normal text-gold">&amp;</span>
          {L(groom.name)}
        </p>
        {lang !== 'en' && (
          <p lang="en" className="pp-caps pp-caps-c text-[25px] text-rosewine">
            {bride.name.en} &amp; {groom.name.en}
          </p>
        )}
        <div className="mt-4 flex items-center gap-3" aria-hidden="true">
          <span className="h-px w-24 bg-linear-to-r from-transparent to-gold" />
          <span className="size-2 rotate-45 bg-gold" />
          <span className="h-px w-24 bg-linear-to-l from-transparent to-gold" />
        </div>
        <p lang="en" className="mt-3 font-latin text-[46px] font-medium leading-[1.2] tracking-[0.12em] text-rosewine">
          {d}
          <span className="mx-3 text-gold">·</span>
          {m}
          <span className="mx-3 text-gold">·</span>
          {y}
        </p>
        <p className="mt-2 font-display text-[23px] leading-[1.7] text-forest">
          {weekday} · {L(hall.name)}
        </p>
        <p className="font-display text-[18px] leading-[1.7] text-ink/65">{L(hall.short)}</p>
      </div>
    </div>
  );
}
