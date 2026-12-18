import { useEffect, useMemo, useState, type CSSProperties } from 'react';
import { useReducedMotion } from 'motion/react';
import { PetalShape } from '../assets/svg/botanicals';

const COLORS = ['#F2A007', '#F7B32B', '#E2601A', '#F2A007', '#FFC94D', '#E9B7B0'];

/** Seeded random, so the shower looks the same each time and renders without layout thrash. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/** A single, gentle shower of marigold petals. Unmounts itself when done. */
export function Petals({ count = 30, duration = 2600 }: { count?: number; duration?: number }) {
  const [done, setDone] = useState(false);
  const petals = useMemo(() => {
    const r = rng(7);
    return Array.from({ length: count }, (_, i) => ({
      id: i,
      left: r() * 100,
      size: 9 + r() * 10,
      delay: r() * 700,
      dur: duration * (0.7 + r() * 0.4),
      drift: (r() - 0.5) * 140,
      spin: (r() > 0.5 ? 1 : -1) * (260 + r() * 420),
      color: COLORS[i % COLORS.length],
      round: r() > 0.55,
    }));
  }, [count, duration]);

  useEffect(() => {
    const id = window.setTimeout(() => setDone(true), duration + 900);
    return () => window.clearTimeout(id);
  }, [duration]);

  if (done) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-30 overflow-hidden">
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 block"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size * (p.round ? 0.9 : 1.35),
            background: `radial-gradient(circle at 35% 30%, rgba(255,255,255,.45), transparent 45%), ${p.color}`,
            borderRadius: p.round ? '50% 50% 45% 55%' : '80% 0 80% 0',
            boxShadow: 'inset -1px -2px 2px rgba(120,40,0,.25)',
            animation: `petal-fall ${p.dur}ms cubic-bezier(.3,.1,.5,1) ${p.delay}ms both`,
            ['--drift' as string]: `${p.drift}px`,
            ['--spin' as string]: `${p.spin}deg`,
          }}
        />
      ))}
    </div>
  );
}

/**
 * A continuous, sparse drift of rose petals over the whole viewport (the watercolour theme's
 * ambient layer). Transform and opacity only; nothing here takes pointer events. Petals start
 * at staggered points of their fall (negative delays), and the layer fades in, so it never
 * begins with a burst. Renders nothing for people who prefer reduced motion.
 * `fixed` (default) covers the viewport; `fixed={false}` fills the nearest positioned ancestor.
 */
export function FloatingPetals({ count = 12, fixed = true, className = '' }: { count?: number; fixed?: boolean; className?: string }) {
  const reduce = useReducedMotion();
  const petals = useMemo(() => {
    const r = rng(11);
    return Array.from({ length: count }, (_, i) => {
      const dur = 15 + r() * 11;
      return {
        id: i,
        // Spread evenly across the width, with a little jitter.
        left: ((i + 0.15 + r() * 0.7) / count) * 100,
        size: 10 + r() * 9,
        dur,
        delay: -r() * dur,
        drift: (r() - 0.5) * 170,
        flutter: 2.6 + r() * 2.2,
        tone: i % 3,
        turn: Math.round(r() * 360),
      };
    });
  }, [count]);

  if (reduce) return null;
  return (
    <div aria-hidden="true" className={`petal-layer pointer-events-none ${fixed ? 'fixed' : 'absolute'} inset-0 overflow-hidden ${className}`}>
      {petals.map((p) => (
        <span
          key={p.id}
          className="absolute top-0 block"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size * 0.7,
              animation: `petal-drift ${p.dur}s linear ${p.delay}s infinite`,
              '--drift': `${p.drift}px`,
            } as CSSProperties
          }
        >
          <span className="petal-flutter block size-full" style={{ animationDuration: `${p.flutter}s`, rotate: `${p.turn}deg` }}>
            <PetalShape tone={p.tone} className="block size-full" />
          </span>
        </span>
      ))}
    </div>
  );
}
