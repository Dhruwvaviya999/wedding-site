import { createContext, useCallback, useContext, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';
import { useNavigate } from 'react-router-dom';
import { GoldRule, Monogram } from '../assets/svg/botanicals';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';

type Phase = 'idle' | 'cover' | 'reveal';

const COVER_MS = 520;
const HOLD_MS = 120;
const REVEAL_MS = 650;

const TransitionContext = createContext<(to: string) => void>(() => undefined);

/**
 * Navigates behind an ivory veil: it fades in with the couple's monogram, the page changes
 * underneath, then it dissolves. Opacity and transform only.
 */
export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => () => timers.current.forEach((id) => window.clearTimeout(id)), []);

  const go = useCallback(
    (to: string) => {
      if (reduce) {
        navigate(to);
        window.scrollTo(0, 0);
        return;
      }
      if (busy.current) return;
      busy.current = true;
      setPhase('cover');
      timers.current.push(
        window.setTimeout(() => {
          navigate(to);
          window.scrollTo(0, 0);
          // Let the new page paint under the veil before it lifts.
          timers.current.push(
            window.setTimeout(() => {
              setPhase('reveal');
              timers.current.push(
                window.setTimeout(() => {
                  setPhase('idle');
                  busy.current = false;
                }, REVEAL_MS + 50),
              );
            }, HOLD_MS),
          );
        }, COVER_MS),
      );
    },
    [navigate, reduce],
  );

  return (
    <TransitionContext.Provider value={go}>
      {children}
      <Veil phase={phase} />
    </TransitionContext.Provider>
  );
}

export function usePageTransition() {
  return useContext(TransitionContext);
}

function Veil({ phase }: { phase: Phase }) {
  const { t } = useI18n();
  const { bride, groom } = wedding.couple;
  // Mounted only while it is in use: nothing to paint or decode on an idle page.
  if (phase === 'idle') return null;
  return (
    <div
      aria-hidden="true"
      data-phase={phase}
      className="veil wash-a no-print pointer-events-none fixed inset-0 z-[60] grid place-items-center"
      style={{ '--veil-in': `${COVER_MS}ms`, '--veil-out': `${REVEAL_MS}ms` } as CSSProperties}
    >
      <div className="veil-mark flex flex-col items-center">
        <div className="relative grid size-[clamp(150px,36vw,210px)] place-items-center">
          <span className="absolute inset-0 rounded-full border border-gold/70" />
          <span className="absolute inset-[6px] rounded-full border border-gold/30" />
          <Monogram first={bride.name.en[0] ?? 'P'} second={groom.name.en[0] ?? 'M'} className="relative h-[72%] w-auto" />
        </div>
        <GoldRule className="mt-5" />
        <p className="mt-2 font-display text-[clamp(20px,5vw,26px)] leading-[1.7] text-forest">{t.common.shubhVivah}</p>
      </div>
    </div>
  );
}
