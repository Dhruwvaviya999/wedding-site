import { Ganesh } from '../../assets/svg/ornaments';
import { wedding } from '../../data/wedding';
import { useI18n } from '../../i18n';
import { Garland, type StrandSpec } from './Garland';
import { Rule, Sheet } from './Sheet';

const TORAN: StrandSpec[] = [
  { x: 4, beads: 16 },
  { x: 25, beads: 11 },
  { x: 46, beads: 7, bell: false },
  { x: 67, beads: 9 },
];

/** Page 2: the invitation itself: Ganesh, invocations, shloka, the request and the couple. */
export function InvitePage() {
  const { t, L, lines, lang } = useI18n();
  const { bride, groom } = wedding.couple;
  const inv = wedding.invitation;
  const [first, ...rest] = wedding.invocations;
  const half = Math.ceil(rest.length / 2);
  const meaning = L(wedding.shloka.meaning);
  const en = lang === 'en';
  const nameCls = en ? 'font-script text-[7cqi] leading-[1.2] text-forest' : 'pp-names font-display text-forest';

  return (
    <Sheet
      label="2"
      wash="b"
      className="justify-center"
      art={
        <>
          <Garland w={20} sw={12} className="left-[2.5cqi] top-0" strands={TORAN} />
          <Garland w={20} sw={12} side="right" className="right-[2.5cqi] top-0" strands={TORAN} />
        </>
      }
    >
      {/* Ganesh flanked by the invocations, as on the card */}
      <div className="grid w-full max-w-[80cqi] grid-cols-[1fr_auto_1fr] items-center gap-x-[2cqi]">
        <div className="pp-small text-balance text-right text-rosewine">
          {rest.slice(0, half).map((i) => (
            <p key={i.en}>{L(i)}</p>
          ))}
        </div>
        <Ganesh className="h-[11cqi] w-[11cqi] text-gold" accent="#C79A3B" />
        <div className="pp-small text-balance text-left text-rosewine">
          {rest.slice(half).map((i) => (
            <p key={i.en}>{L(i)}</p>
          ))}
        </div>
      </div>
      {first && <p className="pp-body mt-[0.4cqi] font-display text-rosewine">{L(first)}</p>}

      <div className="pp-body mt-[0.6cqi] font-display text-forest">
        {lines(wedding.shloka.lines).map((l) => (
          <p key={l}>{l}</p>
        ))}
      </div>
      {meaning && <p className="pp-small max-w-[66cqi] text-balance italic text-ink/65">{meaning}</p>}

      <Rule className="mt-[1.8cqi] w-[32cqi]" />

      <h1 className={`mt-[1.2cqi] font-display text-rosewine ${en ? 'text-[5cqi] leading-[1.2]' : 'text-[4.4cqi] leading-[1.7]'}`}>{L(inv.heading)}</h1>
      <p className={`pp-body text-gold-deep ${en ? 'italic' : ''}`}>{L(inv.tagline)}</p>
      <p className="pp-body mt-[1.2cqi] max-w-[70cqi] text-balance text-ink/80">{L(inv.request)}</p>

      <div className="mt-[2cqi] grid w-full max-w-[82cqi] grid-cols-[1fr_auto_1fr] gap-x-[2.4cqi]">
        <p className={`self-end ${nameCls}`}>
          {L(bride.prefix) && <span className="text-[0.62em]">{L(bride.prefix)} </span>}
          {L(bride.name)}
        </p>
        <span className={`self-center text-gold ${en ? 'font-script text-[5.4cqi] leading-none' : 'pp-body font-display'}`}>{t.print.with}</span>
        <p className={`self-end ${nameCls}`}>
          {L(groom.prefix) && <span className="text-[0.62em]">{L(groom.prefix)} </span>}
          {L(groom.name)}
        </p>
        <p className="pp-small mx-auto max-w-[31cqi] text-balance text-ink/70">{L(inv.brideParentage)}</p>
        <span />
        <p className="pp-small mx-auto max-w-[31cqi] text-balance text-ink/70">{L(inv.groomParentage)}</p>
      </div>

      <p className="pp-body mt-[1.8cqi] max-w-[70cqi] text-balance text-ink/80">{L(inv.blessingAsk)}</p>
      <p className="pp-body mt-[0.4cqi] text-ink/80">
        <span className="font-semibold text-gold-deep">{t.card.kuldevi}:</span> {L(wedding.kuldevi)}
      </p>
    </Sheet>
  );
}
