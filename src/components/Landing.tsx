import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { GarlandCorner, GoldRule, LeafSprig, LotusArt, Monogram } from '../assets/svg/botanicals';
import { Corners, Ganesh } from '../assets/svg/ornaments';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';
import { readGuest } from '../lib/guest';
import { useMusic } from '../lib/music';
import { prefetchDetails } from '../routes';
import { usePageTransition, VeilMark } from './Curtain';
import { LanguageSwitch } from './LanguageSwitch';
import { FloatingPetals } from './Petals';

/**
 * A guest name that already carries an honorific ("શ્રી રમેશભાઈ", "શ્રીમતી …", "Shri Ramesh", "Mrs. Patel"),
 * so the greeting drops its own "શ્રી".
 */
const HONORIFIC = /^\s*(?:શ્રી|श्री|(?:shri|shree|sri|smt|mr|mrs|ms|dr)(?:\.|\s|$))/i;

const WIDE_QUERY = '(min-width: 768px)';

/** The card's doors swing open over this long (landing.css: .invite-door). */
const OPEN_MS = 1300;
/** When the veil takes the mark over from the card's inside: the doors are most of the way open. */
const HANDOFF_MS = 950;
/** The veil rests this much longer on the way in, so its credit line can be read. */
const LINGER_MS = 700;

function useWide(): boolean {
  const [wide, setWide] = useState(() => window.matchMedia(WIDE_QUERY).matches);
  useEffect(() => {
    const mq = window.matchMedia(WIDE_QUERY);
    const onChange = () => setWide(mq.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);
  return wide;
}

/**
 * Becomes true shortly after the page has loaded and gone quiet. Until then the ambient motion
 * (petal drift, garland sway) waits, so the first paint on a slow phone is as light as possible.
 */
function useWarm(): boolean {
  const [warm, setWarm] = useState(false);
  useEffect(() => {
    if (warm) return;
    let idle = 0;
    let timeout = 0;
    const go = () => {
      const ric = window.requestIdleCallback as ((cb: () => void, o?: { timeout: number }) => number) | undefined;
      timeout = window.setTimeout(() => {
        if (ric) idle = ric(() => setWarm(true), { timeout: 1500 });
        else setWarm(true);
      }, 600);
    };
    if (document.readyState === 'complete') go();
    else window.addEventListener('load', go, { once: true });
    return () => {
      window.removeEventListener('load', go);
      window.clearTimeout(timeout);
      if (idle && window.cancelIdleCallback) window.cancelIdleCallback(idle);
    };
  }, [warm]);
  return warm;
}

const at = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties;

/**
 * The front of the invitation card. Rendered once for real, and again (inert) inside each door
 * while the card opens, so the two halves carry exactly what the card showed.
 */
function CardFace({ guest, onOpen }: { guest: string; onOpen?: () => void }) {
  const { t, L, lang, date } = useI18n();
  const { bride, groom } = wedding.couple;
  const invocation = wedding.invocations[0];
  const [yy, mm, dd] = wedding.weddingDate.split('-');
  const greet = HONORIFIC.test(guest) ? t.card.dear : t.card.greeting;
  const indic = lang !== 'en';

  return (
    <div className="invite-paper relative flex h-full flex-col items-center px-7 text-center">
      {/* double gold frame and corner flourishes */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-[9px] rounded-[10px] border border-gold/55" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-[13px] rounded-[8px] border border-gold/25" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 text-gold">
        <Corners size="clamp(40px,12%,54px)" inset="5px" />
      </div>

      <div aria-hidden="true" className="land-in invite-ganesh text-gold-deep" style={at(260)}>
        <Ganesh className="mx-auto block size-full" />
      </div>

      {invocation && (
        <p className="land-in mt-1 font-body text-[clamp(12px,3.2vw,14px)] leading-[1.7] text-gold-deep" style={at(320)}>
          {L(invocation)}
        </p>
      )}

      <div className="land-in mt-[clamp(2px,1vh,10px)]" style={at(400)}>
        <Monogram first={bride.name.en[0] ?? 'P'} second={groom.name.en[0] ?? 'M'} className="invite-mono block w-auto" />
      </div>

      <h1
        lang="en"
        className="land-in caps-spaced mt-[clamp(6px,1.4vh,14px)] pl-[0.22em] invite-names font-latin font-medium leading-[1.2] text-rosewine"
        style={at(500)}
      >
        {bride.name.en} <span className="text-gold-deep">&amp;</span> {groom.name.en}
      </h1>

      {indic ? (
        <p className="land-in mt-[clamp(0px,0.4vh,6px)] invite-tag font-display leading-[1.7] text-forest" style={at(580)}>
          {t.common.shubhVivah}
        </p>
      ) : (
        <p lang="en" className="land-in caps-spaced mt-[clamp(4px,0.8vh,10px)] pl-[0.22em] font-ui text-[clamp(11px,3vw,12.5px)] font-semibold leading-[1.6] text-forest" style={at(580)}>
          {t.common.shubhVivah}
        </p>
      )}

      <div className={`land-in ${indic ? 'mt-[clamp(2px,0.8vh,8px)]' : 'mt-[clamp(8px,1.4vh,14px)]'}`} style={at(640)}>
        <GoldRule />
      </div>

      <p className="land-in mt-[clamp(6px,1.4vh,14px)]" style={at(700)}>
        <time dateTime={wedding.weddingDate}>
          <span lang="en" aria-hidden="true" className="figures-old block pl-[0.2em] invite-date font-latin font-medium leading-none tracking-[0.2em] text-rosewine">
            {dd} · {mm} · {yy}
          </span>
          <span className="sr-only">{date(wedding.weddingDate, 'long')}</span>
        </time>
      </p>

      {guest && (
        <p className="land-in mt-[clamp(10px,2vh,20px)] max-w-72 text-balance font-body text-[clamp(14.5px,3.9vw,17px)] leading-[1.7] text-forest" style={at(780)}>
          <span className="opacity-80">{greet}</span> <span className="font-semibold">{guest}</span>
          {lang === 'en' && ','}
        </p>
      )}

      <div className={`land-in ${guest ? 'mt-[clamp(10px,1.8vh,18px)]' : 'mt-[clamp(16px,3vh,30px)]'}`} style={at(860)}>
        <button
          type="button"
          onClick={onOpen}
          onPointerEnter={() => void prefetchDetails()}
          onFocus={() => void prefetchDetails()}
          className="land-cta btn-gold min-w-48 text-[clamp(15.5px,4.2vw,18px)]"
        >
          <span className={indic ? 'relative top-[0.16em] leading-[1.7]' : 'leading-tight'}>{t.card.open}</span>
          <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="land-arrow size-[1.1em] shrink-0" />
        </button>
      </div>
    </div>
  );
}

/** Page 1: the watercolour landing with the invitation card; "open" swings its doors apart. */
export function Landing() {
  const { t, coupleShort } = useI18n();
  const music = useMusic();
  const go = usePageTransition();
  const reduce = useReducedMotion();
  const wide = useWide();
  const warm = useWarm();
  const guest = useMemo(() => readGuest(), []);
  const [opening, setOpening] = useState(false);
  const [handed, setHanded] = useState(false);
  const markRef = useRef<HTMLDivElement>(null);
  const timer = useRef(0);

  useEffect(() => {
    document.title = t.meta.title(coupleShort());
  }, [t, coupleShort]);

  // Warm the details page once the landing has settled.
  useEffect(() => {
    if (warm) void prefetchDetails();
  }, [warm]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = useCallback(() => {
    if (opening) return;
    // The tap is the gesture browsers need before sound can play.
    music.start();
    void prefetchDetails();
    if (reduce) {
      go('/details');
      return;
    }
    setOpening(true);
    // Most of the way open: the veil takes the mark over from the card's inside and carries it on.
    timer.current = window.setTimeout(() => {
      const rect = markRef.current?.getBoundingClientRect();
      setHanded(true);
      go('/details', { markFrom: rect && rect.width ? rect : undefined, linger: LINGER_MS });
    }, HANDOFF_MS);
  }, [opening, music, go, reduce]);

  return (
    <main className="landing wash-a relative isolate min-h-dvh overflow-hidden" data-ambient={warm || undefined}>
      {/* ---- botanical corners (decorative) ---- */}
      <div aria-hidden="true" className="land-drop land-garland-l pointer-events-none absolute left-0 top-0 z-0">
        <GarlandCorner side="left" strands={wide ? 5 : 3} className="absolute inset-0" />
      </div>
      {wide && (
        <div aria-hidden="true" className="land-drop land-garland-r pointer-events-none absolute right-0 top-0 z-0">
          <GarlandCorner side="right" strands={3} className="absolute inset-0" />
        </div>
      )}
      <div aria-hidden="true" className="land-bloom land-lotus pointer-events-none absolute z-0">
        <LotusArt className="block h-auto w-full" />
      </div>
      <div aria-hidden="true" className="land-bloom land-sprig pointer-events-none absolute bottom-0 left-0 z-0">
        <LeafSprig className="absolute bottom-0 left-0 h-auto w-full opacity-80" />
      </div>

      {warm && <FloatingPetals count={wide ? 14 : 11} className="z-10" />}

      {/* ---- controls ---- */}
      <div className="land-lang fixed top-0 z-40">
        <LanguageSwitch />
      </div>

      {/* ---- the invitation card ---- */}
      <div className="land-stage relative z-20 flex min-h-dvh items-center justify-center">
        <div className="invite relative" data-open={opening || undefined} style={{ '--open-ms': `${OPEN_MS}ms` } as CSSProperties}>
          {/* The inside, seen as the doors part: the veil's own mark, so the veil can take it over. */}
          <div aria-hidden="true" className="invite-inside absolute inset-0 grid place-items-center overflow-hidden rounded-[14px]">
            <span className="invite-glow absolute inset-0" />
            <span className="pointer-events-none absolute inset-[9px] rounded-[10px] border border-gold/45" />
            <div ref={markRef} className="invite-mark relative" style={handed ? { visibility: 'hidden' } : undefined}>
              <VeilMark />
            </div>
          </div>

          {/* The front: in the page flow (it sizes the card), hidden once the doors take its place. */}
          <div className="invite-face relative" style={opening ? { visibility: 'hidden' } : undefined}>
            <CardFace guest={guest} onOpen={open} />
            <span aria-hidden="true" className="invite-glint pointer-events-none absolute inset-0 overflow-hidden rounded-[14px]" />
          </div>

          {/* The doors: each half of the front, with a plain paper back, hinged at the outer edge. */}
          {opening &&
            (['l', 'r'] as const).flatMap((side) => [
              <div key={`${side}-front`} aria-hidden="true" inert className={`invite-door invite-door-${side} invite-door-front`}>
                <div className="invite-door-face">
                  <CardFace guest={guest} />
                </div>
                <span className="invite-shade" />
              </div>,
              <div key={`${side}-back`} aria-hidden="true" className={`invite-door invite-door-${side} invite-door-back`}>
                <span className="invite-shade" />
              </div>,
            ])}
        </div>
      </div>

    </main>
  );
}
