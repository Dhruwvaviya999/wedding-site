import { useCallback, useEffect, useMemo, useState, type CSSProperties } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GarlandCorner, GoldRule, LeafSprig, LotusArt, Monogram } from '../assets/svg/botanicals';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';
import { readGuest } from '../lib/guest';
import { useMusic } from '../lib/music';
import { prefetchDetails } from '../routes';
import { usePageTransition } from './Curtain';
import { LanguageSwitch } from './LanguageSwitch';
import { MusicToggle } from './MusicToggle';
import { FloatingPetals } from './Petals';

/**
 * A guest name that already carries an honorific ("શ્રી રમેશભાઈ", "શ્રીમતી …", "Shri Ramesh", "Mrs. Patel"),
 * so the greeting drops its own "શ્રી".
 */
const HONORIFIC = /^\s*(?:શ્રી|श्री|(?:shri|shree|sri|smt|mr|mrs|ms|dr)(?:\.|\s|$))/i;

const WIDE_QUERY = '(min-width: 768px)';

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

/** Page 1: the watercolour landing with the monogram and the "open invitation" button. */
export function Landing() {
  const { t, L, lang, date, coupleShort } = useI18n();
  const music = useMusic();
  const go = usePageTransition();
  const wide = useWide();
  const warm = useWarm();
  const guest = useMemo(() => readGuest(), []);

  useEffect(() => {
    document.title = t.meta.title(coupleShort());
  }, [t, coupleShort]);

  // Warm the details page once the landing has settled.
  useEffect(() => {
    if (warm) void prefetchDetails();
  }, [warm]);

  const open = useCallback(() => {
    // The tap is the gesture browsers need before sound can play.
    music.start();
    go('/details');
  }, [music, go]);

  const { bride, groom } = wedding.couple;
  const invocation = wedding.invocations[0];
  const [yy, mm, dd] = wedding.weddingDate.split('-');
  const greet = HONORIFIC.test(guest) ? t.card.dear : t.card.greeting;
  const indic = lang !== 'en';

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

      {/* ---- centre column ---- */}
      <div className="land-col relative z-20 mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center px-6 text-center">
        {invocation && (
          <p className="land-in font-body text-[clamp(12.5px,3.4vw,15px)] leading-[1.7] text-gold-deep" style={at(0)}>
            {L(invocation)}
          </p>
        )}

        <div className="land-in mt-[clamp(6px,1.6vh,18px)]" style={at(120)}>
          <Monogram first={bride.name.en[0] ?? 'P'} second={groom.name.en[0] ?? 'M'} className="block h-[clamp(116px,21vh,244px)] w-auto" />
        </div>

        <h1
          lang="en"
          className="land-in caps-spaced mt-[clamp(10px,2vh,22px)] pl-[0.22em] land-names font-latin font-medium leading-[1.2] text-rosewine"
          style={at(260)}
        >
          {bride.name.en} <span className="text-gold-deep">&amp;</span> {groom.name.en}
        </h1>

        {indic ? (
          <p className="land-in mt-[clamp(2px,0.6vh,8px)] land-tag font-display leading-[1.7] text-forest" style={at(360)}>
            {t.common.shubhVivah}
          </p>
        ) : (
          <p lang="en" className="land-in caps-spaced mt-[clamp(6px,1vh,12px)] pl-[0.22em] font-ui text-[clamp(11.5px,3.1vw,13px)] font-semibold leading-[1.6] text-forest" style={at(360)}>
            {t.common.shubhVivah}
          </p>
        )}

        <div className={`land-in ${indic ? 'mt-[clamp(4px,1vh,10px)]' : 'mt-[clamp(10px,1.8vh,18px)]'}`} style={at(400)}>
          <GoldRule />
        </div>

        <p className="land-in mt-[clamp(8px,1.6vh,16px)]" style={at(440)}>
          <time dateTime={wedding.weddingDate}>
            <span lang="en" aria-hidden="true" className="figures-old block pl-[0.2em] land-date font-latin font-medium leading-none tracking-[0.2em] text-rosewine">
              {dd} · {mm} · {yy}
            </span>
            <span className="sr-only">{date(wedding.weddingDate, 'long')}</span>
          </time>
        </p>

        {guest && (
          <p className="land-in mt-[clamp(14px,2.6vh,26px)] max-w-88 text-balance font-body text-[clamp(15px,4.1vw,18px)] leading-[1.7] text-forest" style={at(520)}>
            <span className="opacity-80">{greet}</span> <span className="font-semibold">{guest}</span>
            {lang === 'en' && ','}
          </p>
        )}

        <div className={`land-in ${guest ? 'mt-[clamp(12px,2.2vh,22px)]' : 'mt-[clamp(20px,3.6vh,36px)]'}`} style={at(600)}>
          <button type="button" onClick={open} onPointerEnter={() => void prefetchDetails()} onFocus={() => void prefetchDetails()} className="land-cta btn-gold min-w-52 text-[clamp(16px,4.4vw,19px)]">
            <span className={indic ? 'relative top-[0.16em] leading-[1.7]' : 'leading-tight'}>{t.card.open}</span>
            <ArrowUpRight aria-hidden="true" strokeWidth={1.5} className="land-arrow size-[1.1em] shrink-0" />
          </button>
        </div>
      </div>

      <MusicToggle />
    </main>
  );
}
