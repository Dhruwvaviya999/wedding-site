import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { GoldRule, Monogram } from '../assets/svg/botanicals';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';

type Phase = 'idle' | 'cover' | 'reveal';

const COVER_MS = 520;
const HOLD_MS = 120;
const REVEAL_MS = 800;
/** How long to wait for a lazy page to paint its landing spot before lifting the veil anyway. */
const TARGET_WAIT_MS = 2000;
const EASE = 'cubic-bezier(0.22, 0.8, 0.24, 1)';

/**
 * Put this attribute on the element wrapping the page's own monogram (see useVeilLanding): the
 * veil's monogram flies there as the veil lifts, and the page shows its own copy the moment it lands.
 */
const VEIL_TARGET = 'data-veil-target';

export type GoOptions = {
  /**
   * Where a VeilMark already stands on the current page (its bounding box). The veil takes it
   * over from there instead of fading its own in: hide the page's copy in the same update.
   */
  markFrom?: DOMRect;
  /** Extra time (ms) the full veil stays up before the page changes, so its credit line can be read. */
  linger?: number;
};

const TransitionContext = createContext<(to: string, options?: GoOptions) => void>(() => undefined);
/** True while the veil is up (covering or lifting). */
const VeilActiveContext = createContext(false);

function findTarget(): SVGSVGElement | null {
  return document.querySelector<SVGSVGElement>(`[${VEIL_TARGET}] svg`);
}

/**
 * Navigates behind an ivory veil: it fades in with the couple's monogram, the page changes
 * underneath, then the veil dissolves while its monogram flies to the new page's monogram
 * (when the page has one). Opacity and transform only.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const [target, setTarget] = useState<DOMRect | null>(null);
  const [markFrom, setMarkFrom] = useState<DOMRect | null>(null);
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const go = useCallback(
    (to: string, options?: GoOptions) => {
      const later = (fn: () => void, ms: number) => {
        timers.current.push(window.setTimeout(fn, ms));
      };
      if (reduce) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }
      if (busy.current) return;
      busy.current = true;
      setTarget(null);
      setMarkFrom(options?.markFrom ?? null);
      setPhase('cover');

      const reveal = (rect: DOMRect | null) => {
        setTarget(rect);
        setPhase('reveal');
        later(() => {
          setPhase('idle');
          setTarget(null);
          setMarkFrom(null);
          busy.current = false;
        }, REVEAL_MS + 50);
      };

      later(() => {
        navigate(to);
        window.scrollTo(0, 0);
        // Let the new page paint under the veil before it lifts. A lazy page may still be loading:
        // wait (briefly) for its monogram so the veil's one has somewhere to land.
        const started = performance.now();
        const check = () => {
          const el = findTarget();
          if (el) return reveal(el.getBoundingClientRect());
          if (performance.now() - started > TARGET_WAIT_MS) return reveal(null);
          later(check, 50);
        };
        later(check, HOLD_MS);
      }, COVER_MS + (options?.linger ?? 0));
    },
    [navigate, reduce],
  );

  return (
    <TransitionContext.Provider value={go}>
      <VeilActiveContext.Provider value={phase !== 'idle'}>
        {children}
        <Veil phase={phase} target={target} markFrom={markFrom} />
      </VeilActiveContext.Provider>
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

/**
 * For a page's monogram (marked with VEIL_TARGET). `arrived`: the page mounted under the veil, so
 * it should skip its own entrance (the veil's monogram flies in instead). `hidden`: keep it
 * invisible until the flying monogram lands on it.
 */
export function useVeilLanding(): { arrived: boolean; hidden: boolean } {
  const active = useContext(VeilActiveContext);
  const [arrived] = useState(active);
  return { arrived, hidden: arrived && active };
}

/**
 * The veil's centrepiece: the monogram in a fine gold ring, a gold rule and "Shubh Vivah".
 * Exported so a page can show the very same mark (the card's inside) and hand it to the veil.
 */
export function VeilMark({ className = '' }: { className?: string }) {
  const { t } = useI18n();
  const { bride, groom } = wedding.couple;
  return (
    <div className={`flex flex-col items-center ${className}`}>
      <div className="relative grid size-[clamp(150px,36vw,210px)] place-items-center">
        <span className="veil-trim absolute inset-0 rounded-full border border-gold/70" />
        <span className="veil-trim absolute inset-[6px] rounded-full border border-gold/30" />
        <Monogram
          first={bride.name.en[0] ?? 'P'}
          second={groom.name.en[0] ?? 'M'}
          className="relative h-[72%] w-auto origin-center will-change-transform"
        />
      </div>
      <div className="veil-trim flex flex-col items-center">
        <GoldRule className="mt-5" />
        <p className="mt-2 font-display text-[clamp(20px,5vw,26px)] leading-[1.7] text-forest">{t.common.shubhVivah}</p>
      </div>
    </div>
  );
}

function Veil({ phase, target, markFrom }: { phase: Phase; target: DOMRect | null; markFrom: DOMRect | null }) {
  const { t } = useI18n();
  const markRef = useRef<HTMLDivElement>(null);
  const flying = phase === 'reveal' && target !== null;
  const handoff = phase === 'cover' && markFrom !== null;

  // Handed over by the page: glide from where the page's mark stood to the centre.
  useLayoutEffect(() => {
    if (!handoff || !markFrom) return;
    const el = markRef.current;
    if (!el) return;
    const own = el.getBoundingClientRect();
    if (!own.width) return;
    const dx = markFrom.left + markFrom.width / 2 - (own.left + own.width / 2);
    const dy = markFrom.top + markFrom.height / 2 - (own.top + own.height / 2);
    const s = markFrom.width / own.width;
    const anim = el.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${s})` }, { transform: 'none' }], {
      duration: COVER_MS,
      easing: EASE,
    });
    return () => anim.cancel();
  }, [handoff, markFrom]);

  // Fly the monogram from its place on the veil to the page's monogram.
  useLayoutEffect(() => {
    if (!flying || !target) return;
    const svg = markRef.current?.querySelector('svg');
    if (!svg) return;
    const from = svg.getBoundingClientRect();
    if (!from.width) return;
    const dx = target.left + target.width / 2 - (from.left + from.width / 2);
    const dy = target.top + target.height / 2 - (from.top + from.height / 2);
    const s = target.width / from.width;
    const anim = svg.animate([{ transform: 'none' }, { transform: `translate(${dx}px, ${dy}px) scale(${s})` }], {
      duration: REVEAL_MS,
      easing: EASE,
      fill: 'forwards',
    });
    return () => anim.cancel();
  }, [flying, target]);

  // Mounted only while it is in use: nothing to paint or decode on an idle page.
  if (phase === 'idle') return null;
  return (
    <div
      aria-hidden="true"
      data-phase={phase}
      data-fly={flying || undefined}
      data-handoff={markFrom ? true : undefined}
      className="veil no-print pointer-events-none fixed inset-0 z-[60] grid place-items-center"
      style={{ '--veil-in': `${COVER_MS}ms`, '--veil-out': `${REVEAL_MS}ms` } as CSSProperties}
    >
      <div className="veil-bg wash-a absolute inset-0">
        {/* The maker's credit fades in and out with the paper. */}
        <p className="absolute inset-x-0 bottom-[calc(2rem+var(--safe-b))] px-6 text-center font-body text-[0.925rem] leading-(--lh-body) text-forest/85">
          {t.footer.madeBy}
        </p>
      </div>
      <div ref={markRef} className="veil-mark relative">
        <VeilMark />
      </div>
    </div>
  );
}
