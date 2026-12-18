import { LotusArt, Monogram } from '../../assets/svg/botanicals';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Garland } from './Garland';
import { Caps, Rule, Sheet, dateParts, weekdayOf } from './Sheet';

/** Page 1: the cover, in the spirit of the site's landing (garland, monogram, names, date, lotus). */
export function CoverPage() {
  const { t, L } = useI18n();
  const { bride, groom } = wedding.couple;
  const [d, m, y] = dateParts(wedding.weddingDate);
  const weekday = weekdayOf(wedding.weddingDate, t.common.weekdays);

  return (
    <Sheet
      label="1"
      wash="a"
      className="justify-center"
      art={
        <>
          <Garland
            w={34}
            className="left-[2.5cqi] top-0"
            strands={[
              { x: 2, beads: 22 },
              { x: 17, beads: 31 },
              { x: 32, beads: 15, bell: false },
              { x: 47, beads: 25 },
              { x: 62, beads: 11, bell: false },
            ]}
          />
          <LotusArt className="absolute -right-[3cqi] -bottom-[1cqi] w-[32cqi]" />
        </>
      }
    >
      <p className="pp-small font-display text-rosewine/90">{L(wedding.invocations[0]!)}</p>

      <Monogram first={bride.name.en.charAt(0)} second={groom.name.en.charAt(0)} className="mt-[1.2cqi] h-[25cqi] w-[25cqi]" />

      <Caps className="mt-[2.4cqi] text-[3.5cqi] text-rosewine">
        {bride.name.en} &amp; {groom.name.en}
      </Caps>

      <Rule className="mt-[2.2cqi] w-[28cqi]" />

      <h1 className="mt-[1.2cqi] font-display text-[5cqi] leading-[1.7] text-rosewine">{t.common.shubhVivah}</h1>

      <p lang="en" className="font-latin text-[5.6cqi] font-medium leading-[1.2] tracking-[0.12em] text-rosewine">
        {d}
        <span className="mx-[1.4cqi] text-gold">·</span>
        {m}
        <span className="mx-[1.4cqi] text-gold">·</span>
        {y}
      </p>
      <p className="pp-body mt-[0.6cqi] text-forest">{weekday}</p>

      <div className="mt-[4.4cqi] flex w-[46cqi] items-end gap-[1.6cqi] text-left" aria-label={t.print.writeName}>
        <span className="pp-body shrink-0 font-display text-forest">{t.card.guestPrefix}</span>
        <span className="pp-writeline" />
      </div>
    </Sheet>
  );
}
