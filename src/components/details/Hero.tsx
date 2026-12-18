import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';
import { m } from 'motion/react';
import { Link } from 'react-router-dom';
import { GarlandCorner, GoldRule, LotusArt, Monogram, PetalShape } from '../../assets/svg/botanicals';
import { Bansuri, MorPankh } from '../../assets/svg/ornaments';
import { wedding, type Person } from '../../data/wedding';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { usePdfLink } from '../../hooks/usePdfLink';
import { useI18n } from '../../i18n';
import { asset } from '../../lib/asset';
import { useVeilLanding } from '../Curtain';
import { Hairline } from './common';

const EASE = [0.22, 0.8, 0.24, 1] as const;

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

/** "ચિ. પૂજા": the honorific a touch smaller and softer than the name. */
function PersonName({ person, className }: { person: Person; className: string }) {
  const { L } = useI18n();
  const prefix = L(person.prefix);
  return (
    <span className={`block ${className}`}>
      {prefix && <span className="text-[0.66em]">{prefix} </span>}
      {L(person.name)}
    </span>
  );
}

/** A slim gold line with a bead running down it: "there is more below". */
function ScrollCue({ label }: { label: string }) {
  return (
    <m.button
      {...rise(1)}
      type="button"
      onClick={() => scrollToSection('invitation')}
      className="group relative flex min-h-11 flex-col items-center gap-2 px-4 pt-1 font-ui text-[12.5px] text-rosewine/70 transition-colors hover:text-rosewine"
    >
      <span>{label}</span>
      <span aria-hidden="true" className="scroll-cue relative block h-9 w-px overflow-hidden bg-gold/25 sm:h-11">
        <span className="scroll-cue-bead absolute inset-x-0 top-0 h-3.5 bg-gradient-to-b from-transparent to-gold" />
      </span>
    </m.button>
  );
}

const ARCH = 'M16 398 V160 C16 98 60 56 112 44 C130 40 143 28 150 10 C157 28 170 40 188 44 C240 56 284 98 284 160 V398';
const ARCH_INNER = 'M26 398 V162 C26 106 66 68 114 56 C131 52 143 42 150 26 C157 42 169 52 186 56 C234 68 274 106 274 162 V398';
/** The inner arch as a mask, so the lotus pond stays inside the window at any size. */
const ARCH_MASK = `url("data:image/svg+xml,${encodeURIComponent(
  `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 400' preserveAspectRatio='none'><path d='${ARCH_INNER} Z'/></svg>`,
)}")`;

const PETALS = [
  { l: '4%', t: '34%', r: 24, s: 15, tone: 0 },
  { l: '88%', t: '22%', r: -36, s: 12, tone: 2 },
  { l: '93%', t: '58%', r: 60, s: 16, tone: 1 },
  { l: '-3%', t: '66%', r: -20, s: 11, tone: 2 },
  { l: '76%', t: '6%', r: 12, s: 10, tone: 0 },
];

/**
 * The art panel shown when no painting is supplied: a fine gold temple arch with a soft sage
 * wash, Krishna's flute and peacock feather crossed inside a halo, and a lotus pond rising
 * from the base. Original SVG throughout.
 */
function ArchArt() {
  return (
    <div className="absolute inset-0" aria-hidden="true">
      {/* ground: wash, glow and halo */}
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="heroArchFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D5E8DE" />
            <stop offset="0.6" stopColor="#E9F2EC" stopOpacity="0.85" />
            <stop offset="1" stopColor="#FBF6EE" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="heroArchWater" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#CFE3D8" stopOpacity="0" />
            <stop offset="1" stopColor="#B9D6C6" stopOpacity="0.75" />
          </linearGradient>
          <radialGradient id="heroArchSun" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#FFF8E6" />
            <stop offset="0.65" stopColor="#FCEFD3" stopOpacity="0.75" />
            <stop offset="1" stopColor="#FCEFD3" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={`${ARCH} Z`} fill="url(#heroArchFill)" />
        <circle cx="150" cy="166" r="108" fill="url(#heroArchSun)" />
        <circle cx="150" cy="166" r="84" fill="none" stroke="#C29A45" strokeWidth="0.9" />
        <circle cx="150" cy="166" r="92" fill="none" stroke="#C29A45" strokeWidth="1" strokeDasharray="0.1 5" strokeLinecap="round" />
        {/* still water at the foot of the arch */}
        <rect x="26" y="322" width="248" height="76" fill="url(#heroArchWater)" />
        <g fill="none" stroke="#7FAF98" strokeLinecap="round" strokeOpacity="0.55" strokeWidth="0.9">
          <path d="M46 352 Q76 347 106 352" />
          <path d="M190 346 Q222 341 254 346" />
          <path d="M70 372 Q118 365 166 372" />
          <path d="M150 386 Q200 379 250 386" />
          <path d="M36 390 Q64 385 92 390" />
        </g>
      </svg>

      {/* window contents, clipped to the inner arch */}
      <div className="absolute inset-0" style={{ WebkitMaskImage: ARCH_MASK, maskImage: ARCH_MASK, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' }}>
        <div className="absolute left-1/2 top-[15%] h-[44%] w-[72%] -translate-x-1/2">
          <MorPankh className="anim-sway absolute left-1/2 top-0 h-full w-auto -translate-x-1/2 rotate-[6deg]" />
          <Bansuri className="absolute left-0 top-[40%] w-full -rotate-[12deg]" />
        </div>
        <LotusArt ring={false} className="absolute -bottom-[7%] left-1/2 w-[74%] -translate-x-[56%]" />
      </div>

      {/* frame */}
      <svg viewBox="0 0 300 400" className="absolute inset-0 h-full w-full overflow-visible">
        <path d={ARCH} fill="none" stroke="#C29A45" strokeWidth="1.3" />
        <path d={ARCH_INNER} fill="none" stroke="#C29A45" strokeWidth="0.6" strokeOpacity="0.75" />
        <path d="M150 -2 L154.5 5 L150 12 L145.5 5Z" fill="#C29A45" />
        <circle cx="150" cy="18" r="1.5" fill="#C29A45" />
        <path d="M-6 398 H306" stroke="#C29A45" strokeWidth="1" />
        <path d="M136 398 L150 391 L164 398 L150 405Z" fill="#FBF6EE" stroke="#C29A45" strokeWidth="0.9" />
        <circle cx="-8" cy="398" r="1.6" fill="#C29A45" />
        <circle cx="308" cy="398" r="1.6" fill="#C29A45" />
      </svg>

      {PETALS.map((p) => (
        <PetalShape
          key={p.l + p.t}
          tone={p.tone}
          className="absolute"
          style={{ left: p.l, top: p.t, width: p.s * 1.6, transform: `rotate(${p.r}deg)` }}
        />
      ))}
    </div>
  );
}

/**
 * The first screen: no header above it, so it starts at the very top (below the notch). The
 * language chip floats over its top-right corner and the music and menu discs over the bottom-right,
 * so the names sit in the calm centre column. On wide screens the arch art takes the right side.
 */
export function Hero() {
  const { t, date, lang } = useI18n();
  const pdf = usePdfLink(lang);
  const artSrc = asset(wedding.art.krishnaRadha);
  const [art, setArt] = useState(false);
  // Optional painting: shown only if public/images/krishna-radha.png exists.
  useEffect(() => {
    const img = new Image();
    img.onload = () => setArt(img.naturalWidth > 0);
    img.src = artSrc;
  }, [artSrc]);
  const landing = useVeilLanding();
  const { bride, groom } = wedding.couple;
  const en = lang === 'en';
  const nameClass = en
    ? 'font-script font-normal text-[clamp(3.4rem,min(19vw,9.6svh),6rem)] leading-[1.12] lg:text-[clamp(4.5rem,10.5svh,6.5rem)]'
    : 'font-display text-[clamp(2.5rem,min(16vw,7.4svh),4.5rem)] leading-[1.42] lg:text-[clamp(3.5rem,8svh,5rem)]';

  const pdfInner = (
    <>
      <Download aria-hidden="true" className="size-4" />
      {t.footer.downloadPdf}
    </>
  );
  const pdfClass =
    'inline-flex min-h-11 items-center gap-1.5 px-2 font-ui text-[13.5px] text-gold-deep underline decoration-gold/40 underline-offset-[6px] transition-colors hover:text-rosewine hover:decoration-rosewine/50';

  return (
    <section
      id="hero"
      aria-labelledby="hero-title"
      className="wash-a fade-b relative isolate overflow-hidden lg:grid lg:min-h-svh lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)]"
    >
      {/* Text column: the whole first screen on phones and tablets. */}
      <div className="hero-first relative flex flex-col items-center px-6 text-center lg:px-10">
        <GarlandCorner side="left" strands={4} className="absolute left-0 top-0 h-[260px] w-[118px] xs:h-[300px] xs:w-[132px] sm:w-[170px] lg:w-[210px]" />
        <GarlandCorner side="right" strands={2} className="absolute right-0 top-[3.6rem] hidden h-[200px] w-[110px] md:block lg:hidden" />

        {/* top padding clears the notch and the floating language chip */}
        <div className="flex w-full flex-1 flex-col items-center justify-center pb-3 pt-[calc(var(--safe-t)+3.75rem)] sm:pt-[calc(var(--safe-t)+5rem)] lg:pt-[calc(var(--safe-t)+4rem)]">
          {/* Coming from the card, the veil's monogram flies in and lands here instead of this one rising. */}
          <m.div
            {...(landing.arrived ? {} : rise(0.05))}
            data-veil-target=""
            style={landing.hidden ? { visibility: 'hidden' } : undefined}
            aria-hidden="true"
          >
            <Monogram
              first={bride.name.en[0] ?? 'P'}
              second={groom.name.en[0] ?? 'M'}
              className="mx-auto w-[clamp(4.5rem,12.5svh,8rem)]"
            />
          </m.div>

          {!en && (
            <m.p {...rise(0.12)} lang="en" className="caps-spaced font-latin text-[0.78rem] font-semibold text-rosewine/85 sm:text-[0.9rem]">
              {bride.name.en} &amp; {groom.name.en}
            </m.p>
          )}

          <m.p
            {...rise(0.2)}
            className={`mt-3 w-full max-w-[17rem] text-rosewine sm:max-w-[20rem] ${
              en ? 'caps-spaced font-latin text-[0.95rem] font-semibold sm:text-[1.05rem]' : 'font-display text-[clamp(1.25rem,min(5.6vw,3.1svh),1.7rem)] leading-[1.6]'
            }`}
          >
            <Hairline>
              <span className="shrink-0">{t.common.shubhVivah}</span>
            </Hairline>
          </m.p>

          <m.h1 {...rise(0.34)} id="hero-title" className={`text-forest ${en ? 'mt-1' : 'mt-0.5'}`}>
            <PersonName person={bride} className={nameClass} />
            <span className={`mx-auto block w-36 ${en ? '-my-1' : 'my-0.5'}`}>
              <Hairline>
                <span className={`shrink-0 text-gold-deep ${en ? 'font-latin text-[1.4rem] italic leading-[1.3]' : 'font-display text-[1rem] leading-[1.7]'}`}>{t.hero.with}</span>
              </Hairline>
            </span>
            <PersonName person={groom} className={nameClass} />
          </m.h1>

          <m.div {...rise(0.5)} className="mt-4 [@media(max-height:680px)]:mt-2">
            <GoldRule />
            <p
              className={`mt-3 text-rosewine ${
                en ? 'font-latin text-[1.35rem] font-medium leading-[1.4]' : 'font-display text-[clamp(1.05rem,4.3vw,1.3rem)] leading-[1.7]'
              }`}
            >
              {date(wedding.weddingDate, 'long')}
            </p>
          </m.div>

          <m.div {...rise(0.62)} className="mt-1">
            {pdf.isFile ? (
              <a href={pdf.href} download={pdf.filename} className={pdfClass}>
                {pdfInner}
              </a>
            ) : (
              <Link to={pdf.to} className={pdfClass}>
                {pdfInner}
              </Link>
            )}
          </m.div>
        </div>

        <div className="pb-[calc(var(--safe-b)+0.75rem)] lg:pb-8">
          <ScrollCue label={t.hero.scroll} />
        </div>
      </div>

      {/* Art panel: below the first screen on phones, the right-hand side on wide screens. */}
      <m.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.1, delay: 0.2, ease: EASE }}
        className="relative px-6 pb-14 pt-6 lg:px-0 lg:pb-0 lg:pt-0"
      >
        {art ? (
          <img
            src={artSrc}
            alt=""
            className="hero-art-img mx-auto h-[min(70svh,560px)] w-full object-contain object-bottom lg:absolute lg:inset-0 lg:h-full"
          />
        ) : (
          <div className="relative mx-auto aspect-[3/4] w-[min(80vw,380px)] lg:absolute lg:inset-y-[9%] lg:left-1/2 lg:w-auto lg:-translate-x-1/2">
            <ArchArt />
          </div>
        )}
        <GarlandCorner side="right" strands={3} className="absolute right-0 top-[4.25rem] hidden h-[320px] w-[180px] lg:block" />
      </m.div>
    </section>
  );
}
