/**
 * Hand-drawn botanical artwork for the watercolour theme: jasmine (mogra) strings with brass
 * bells, leafy sprigs, a lotus pond, the couple's monogram and drifting petals.
 * All original SVG; colours follow the sage, blush and gold palette.
 */
import { useId, type CSSProperties, type ReactNode } from 'react';

interface ArtProps {
  className?: string;
  style?: CSSProperties;
}

const C = {
  leafDark: '#2F6550',
  leaf: '#4E8A6E',
  leafLight: '#9CC6AE',
  forest: '#1F4A3D',
  wine: '#8A1C3C',
  gold: '#C29A45',
  goldDeep: '#8A6420',
  blush: '#F4C7D0',
  pink: '#E58FA6',
  pinkDeep: '#C25877',
  jasmine: '#FFFDF7',
  jasmineShade: '#E9E2CF',
};

function useIds(...names: string[]) {
  const base = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  return Object.fromEntries(names.map((n) => [n, `${n}${base}`])) as Record<string, string>;
}

/* ------------------------------------------------------------------ */
/*  Leaves                                                             */
/* ------------------------------------------------------------------ */

/** A pointed leaf lying along +x from the origin. */
function leafD(len: number, w: number) {
  return `M0 0 C${len * 0.22} ${-w} ${len * 0.68} ${-w * 1.05} ${len} 0 C${len * 0.68} ${w * 0.95} ${len * 0.22} ${w} 0 0Z`;
}

function Leaf({ x, y, angle, len, w, fill, vein = true }: { x: number; y: number; angle: number; len: number; w: number; fill: string; vein?: boolean }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={leafD(len, w)} fill={fill} />
      {vein && <path d={`M${len * 0.04} 0 Q${len * 0.5} ${-w * 0.12} ${len * 0.94} 0`} stroke={C.leafDark} strokeOpacity={0.35} strokeWidth={0.8} fill="none" />}
    </g>
  );
}

/** A curving sprig of leaves (used beside the monogram and at the top of the garlands). */
export function LeafSprig({ className, style, flip = false }: ArtProps & { flip?: boolean }) {
  const id = useIds('lg');
  const leaves: [number, number, number, number, number][] = [
    [18, 108, -110, 30, 9],
    [26, 86, -40, 28, 8],
    [22, 70, -140, 27, 8],
    [34, 52, -30, 25, 7],
    [32, 38, -150, 22, 7],
    [44, 22, -60, 20, 6],
  ];
  return (
    <svg viewBox="0 0 80 130" className={className} style={{ ...style, transform: flip ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <defs>
        <linearGradient id={id.lg} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.leafDark} />
          <stop offset="0.6" stopColor={C.leaf} />
          <stop offset="1" stopColor={C.leafLight} />
        </linearGradient>
      </defs>
      <path d="M14 128 C22 100 24 70 36 46 C42 32 46 22 48 10" stroke={C.leaf} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      {leaves.map(([x, y, a, l, w]) => (
        <Leaf key={`${x}-${y}`} x={x} y={y} angle={a} len={l} w={w} fill={`url(#${id.lg})`} />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Jasmine string with a brass bell                                   */
/* ------------------------------------------------------------------ */

function JasmineFlower({ y, turn }: { y: number; turn: number }) {
  return (
    <g transform={`translate(12 ${y}) rotate(${turn}) scale(1.3)`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cx="0" cy="-3.3" rx="2.3" ry="3.6" transform={`rotate(${a})`} fill={C.jasmine} stroke={C.jasmineShade} strokeWidth={0.5} />
      ))}
      <circle r="1.2" fill="#E8D98A" />
    </g>
  );
}

function JasmineBuds({ y, turn }: { y: number; turn: number }) {
  return (
    <g transform={`translate(12 ${y}) rotate(${turn}) scale(1.25)`}>
      <ellipse cx="-2.6" cy="0" rx="2.1" ry="4.4" transform="rotate(-28)" fill={C.jasmine} stroke={C.jasmineShade} strokeWidth={0.5} />
      <ellipse cx="2.6" cy="0" rx="2.1" ry="4.4" transform="rotate(28)" fill={C.jasmine} stroke={C.jasmineShade} strokeWidth={0.5} />
      <circle cy="3.4" r="1.3" fill={C.leaf} />
    </g>
  );
}

function RoseBud({ y, fill }: { y: number; fill: string }) {
  return (
    <g transform={`translate(12 ${y}) scale(1.15)`}>
      <path d="M-4.6 0 C-4.6 -5 -1.5 -7 0 -7.2 C1.5 -7 4.6 -5 4.6 0 C4.6 3.6 2 5.4 0 5.4 C-2 5.4 -4.6 3.6 -4.6 0Z" fill={fill} />
      <path d="M-2.6 -1.5 C-1.2 -4.6 1.2 -4.6 2.6 -1.5" stroke="#FFFFFF" strokeOpacity={0.45} strokeWidth={0.8} fill="none" />
      <path d="M-4 3 C-2.5 6.5 2.5 6.5 4 3 L2 7.6 L0 6.2 L-2 7.6Z" fill={C.leaf} />
    </g>
  );
}

/**
 * One hanging string: jasmine flowers and buds with a few rose buds, ending in a brass bell.
 * Width 24 units; the height grows with `beads`. Give it a width in CSS and it keeps its shape.
 */
export function JasmineStrand({ beads = 22, bell = true, className, style }: ArtProps & { beads?: number; bell?: boolean }) {
  const id = useIds('brass', 'rose');
  const step = 9;
  const end = 6 + beads * step;
  const h = end + (bell ? 30 : 8);
  const items: ReactNode[] = [];
  for (let i = 0; i < beads; i++) {
    const y = 6 + i * step;
    if (i % 7 === 4) items.push(<RoseBud key={i} y={y} fill={`url(#${id.rose})`} />);
    else if (i % 2 === 0) items.push(<JasmineFlower key={i} y={y} turn={(i * 23) % 72} />);
    else items.push(<JasmineBuds key={i} y={y} turn={i % 4 === 1 ? 8 : -8} />);
  }
  return (
    <svg viewBox={`0 0 24 ${h}`} className={className} style={style} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={id.brass} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#7A5418" />
          <stop offset="0.35" stopColor="#E9C977" />
          <stop offset="0.55" stopColor="#C9973A" />
          <stop offset="1" stopColor="#6E4A14" />
        </linearGradient>
        <radialGradient id={id.rose} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#F6B9C8" />
          <stop offset="1" stopColor={C.pinkDeep} />
        </radialGradient>
      </defs>
      <line x1="12" y1="0" x2="12" y2={end} stroke="#CDBF97" strokeWidth={0.8} />
      {items}
      {bell ? (
        <g transform={`translate(12 ${end})`}>
          <circle cy="2.6" r="2.2" fill="none" stroke={C.goldDeep} strokeWidth={1.1} />
          <path d="M-8 17 C-8.4 9 -5.4 5 0 4.6 C5.4 5 8.4 9 8 17 L10.2 21.4 L-10.2 21.4Z" fill={`url(#${id.brass})`} />
          <ellipse cy="21.4" rx="10.2" ry="1.9" fill="#6E4A14" />
          <path d="M-4.6 9 C-3.6 7 -2 6.4 -0.8 6.2" stroke="#FFF4D2" strokeOpacity={0.7} strokeWidth={1} fill="none" strokeLinecap="round" />
          <path d="M-6.6 13.5 H6.6" stroke="#7A5418" strokeOpacity={0.5} strokeWidth={0.7} />
          <circle cy="24.4" r="2" fill="#6E4A14" />
        </g>
      ) : (
        <RoseBud y={end + 2} fill={`url(#${id.rose})`} />
      )}
    </svg>
  );
}

/**
 * The garland corner: a leafy branch with jasmine strings of different lengths hanging from it.
 * Each string sways on its own (transform only). `side="right"` mirrors it.
 */
export function GarlandCorner({ className, style, side = 'left', strands = 4 }: ArtProps & { side?: 'left' | 'right'; strands?: number }) {
  const all = [
    { left: '6%', beads: 26, bell: true, dur: 5.6, delay: 0 },
    { left: '24%', beads: 34, bell: true, dur: 6.4, delay: 0.8 },
    { left: '43%', beads: 20, bell: false, dur: 5.2, delay: 0.3 },
    { left: '62%', beads: 28, bell: true, dur: 6.9, delay: 1.2 },
    { left: '80%', beads: 16, bell: false, dur: 5.9, delay: 0.5 },
  ].slice(0, strands);
  return (
    <div className={`pointer-events-none ${className ?? ''}`} style={{ ...style, transform: side === 'right' ? 'scaleX(-1)' : undefined }} aria-hidden="true">
      <div className="relative h-full w-full">
        {all.map((s, i) => (
          <JasmineStrand
            key={i}
            beads={s.beads}
            bell={s.bell}
            className="anim-garland absolute top-[2%] w-[11%] max-w-[30px] min-w-[15px]"
            style={{ left: s.left, animationDuration: `${s.dur}s`, animationDelay: `-${s.delay}s` }}
          />
        ))}
        <LeafBranch className="absolute -left-[6%] -top-[4%] w-[112%]" />
      </div>
    </div>
  );
}

/** Leaves along a drooping quadratic stem from (x, y): alternate sides, smaller towards the tip. */
function HangingSprig({ x, y, dx, len, curl, count, size, fills }: { x: number; y: number; dx: number; len: number; curl: number; count: number; size: number; fills: [string, string] }) {
  const p1 = { x: x + curl, y: y + len * 0.55 };
  const p2 = { x: x + dx, y: y + len };
  const at = (t: number) => ({
    x: (1 - t) ** 2 * x + 2 * (1 - t) * t * p1.x + t * t * p2.x,
    y: (1 - t) ** 2 * y + 2 * (1 - t) * t * p1.y + t * t * p2.y,
    a: (Math.atan2(2 * (1 - t) * (p1.y - y) + 2 * t * (p2.y - p1.y), 2 * (1 - t) * (p1.x - x) + 2 * t * (p2.x - p1.x)) * 180) / Math.PI,
  });
  const leaves = Array.from({ length: count }, (_, i) => {
    const t = 0.22 + (i / Math.max(1, count - 1)) * 0.7;
    const p = at(t);
    const side = i % 2 === 0 ? 1 : -1;
    const k = 1 - t * 0.38;
    return <Leaf key={i} x={p.x} y={p.y} angle={p.a + side * 42} len={size * k} w={size * 0.27 * k} fill={i % 2 === 0 ? fills[0] : fills[1]} />;
  });
  const tip = at(1);
  return (
    <g>
      <path d={`M${x} ${y} Q${p1.x} ${p1.y} ${p2.x} ${p2.y}`} stroke="#5C7A4E" strokeWidth={1.3} fill="none" strokeLinecap="round" />
      {leaves}
      <Leaf x={tip.x} y={tip.y} angle={tip.a - 8} len={size * 0.62} w={size * 0.17} fill={fills[0]} />
    </g>
  );
}

/**
 * The branch the strings hang from: a gentle diagonal, layered leaves and short drooping sprigs
 * that fall between the strings (so the corner reads as a full canopy, not a bare stick).
 */
function LeafBranch({ className }: ArtProps) {
  const id = useIds('a', 'b', 'c', 'bud');
  const fa = `url(#${id.a})`;
  const fb = `url(#${id.b})`;
  const fc = `url(#${id.c})`;
  // [x, y, angle, length, width, fill] along the main branch: up-leaves and down-leaves alternate.
  const leaves: [number, number, number, number, number, string][] = [
    [6, 15, 200, 44, 12, fa],
    [18, 16, -38, 40, 11, fb],
    [30, 20, 128, 50, 13, fa],
    [48, 23, -24, 46, 12, fa],
    [62, 26, 104, 44, 12, fc],
    [78, 29, -52, 40, 11, fb],
    [96, 32, 146, 48, 13, fa],
    [112, 35, -18, 52, 13, fa],
    [128, 38, 84, 42, 11, fb],
    [146, 41, -46, 44, 12, fc],
    [160, 43, 132, 46, 12, fa],
    [180, 46, -20, 46, 12, fa],
    [198, 50, 98, 40, 11, fc],
    [214, 53, -40, 40, 11, fb],
    [232, 56, 140, 40, 11, fa],
    [250, 60, -16, 38, 10, fa],
    [270, 63, 70, 34, 10, fb],
    [292, 67, -30, 26, 8, fa],
  ];
  return (
    <svg viewBox="0 0 300 150" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={id.a} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.leafDark} />
          <stop offset="0.7" stopColor={C.leaf} />
          <stop offset="1" stopColor={C.leafLight} />
        </linearGradient>
        <linearGradient id={id.b} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3D7660" stopOpacity="0.92" />
          <stop offset="1" stopColor="#B9D8C6" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id={id.c} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#24503F" />
          <stop offset="1" stopColor="#5E9784" />
        </linearGradient>
        <radialGradient id={id.bud} cx="0.4" cy="0.35" r="0.7">
          <stop offset="0" stopColor="#F6B9C8" />
          <stop offset="1" stopColor={C.pinkDeep} />
        </radialGradient>
      </defs>

      {/* drooping sprigs, behind the branch, falling between the strings */}
      <HangingSprig x={20} y={17} dx={-8} len={92} curl={10} count={6} size={34} fills={[fb, fa]} />
      <HangingSprig x={72} y={27} dx={4} len={70} curl={-12} count={5} size={30} fills={[fa, fb]} />
      <HangingSprig x={122} y={37} dx={-6} len={84} curl={12} count={6} size={32} fills={[fb, fc]} />
      <HangingSprig x={172} y={45} dx={6} len={58} curl={-10} count={4} size={28} fills={[fa, fb]} />
      <HangingSprig x={222} y={55} dx={-4} len={50} curl={8} count={4} size={26} fills={[fb, fa]} />

      <path d="M-6 13 C50 20 110 34 170 44 C215 52 258 60 304 68" stroke="#6B5A3A" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      {leaves.map(([x, y, a, l, w, f]) => (
        <Leaf key={`${x}-${y}-${a}`} x={x} y={y} angle={a} len={l} w={w} fill={f} />
      ))}

      {/* jasmine clusters and a couple of rose buds tucked into the leaves */}
      {[
        [40, 22],
        [56, 30],
        [138, 40],
        [150, 47],
        [206, 52],
        [262, 64],
      ].map(([x = 0, y = 0], i) => (
        <g key={`j${x}`} transform={`translate(${x} ${y}) rotate(${i * 17})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cy="-3.4" rx="2.6" ry="4" transform={`rotate(${a})`} fill={C.jasmine} stroke={C.jasmineShade} strokeWidth={0.5} />
          ))}
          <circle r="1.3" fill="#E8D98A" />
        </g>
      ))}
      {[
        [90, 36, -20],
        [188, 54, 15],
      ].map(([x = 0, y = 0, r = 0]) => (
        <g key={`b${x}`} transform={`translate(${x} ${y}) rotate(${r})`}>
          <path d="M-4.2 0 C-4.2 -4.6 -1.4 -6.6 0 -6.8 C1.4 -6.6 4.2 -4.6 4.2 0 C4.2 3.3 1.8 5 0 5 C-1.8 5 -4.2 3.3 -4.2 0Z" fill={`url(#${id.bud})`} />
          <path d="M-3.6 2.8 C-2.3 6 2.3 6 3.6 2.8 L1.8 7 L0 5.8 L-1.8 7Z" fill={C.leaf} />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Lotus                                                              */
/* ------------------------------------------------------------------ */

function petalD(len: number, w: number) {
  return `M0 0 C${-w} ${-len * 0.32} ${-w * 0.62} ${-len * 0.84} 0 ${-len} C${w * 0.62} ${-len * 0.84} ${w} ${-len * 0.32} 0 0Z`;
}

function Petal({ angle, len, w, fill }: { angle: number; len: number; w: number; fill: string }) {
  return (
    <g transform={`rotate(${angle})`}>
      <path d={petalD(len, w)} fill={fill} stroke={C.pinkDeep} strokeOpacity={0.32} strokeWidth={0.8} />
      <path d={`M0 -3 Q${w * 0.06} ${-len / 2} 0 ${-len * 0.9}`} stroke={C.pinkDeep} strokeOpacity={0.22} strokeWidth={0.8} fill="none" />
    </g>
  );
}

/** One open lotus flower centred on its base. */
function LotusFlower({ ids, scale = 1, x, y }: { ids: Record<string, string>; scale?: number; x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale} ${scale * 0.94})`}>
      {[-72, -44, -16, 16, 44, 72].map((a) => (
        <Petal key={`b${a}`} angle={a} len={118} w={33} fill={`url(#${ids.pBack})`} />
      ))}
      {[-58, -29, 0, 29, 58].map((a) => (
        <Petal key={`m${a}`} angle={a} len={108} w={32} fill={`url(#${ids.pMid})`} />
      ))}
      <ellipse cy="-14" rx="22" ry="9" fill="#F1C94E" />
      {Array.from({ length: 11 }, (_, i) => -25 + i * 5).map((dx) => (
        <line key={dx} x1={dx * 0.8} y1="-14" x2={dx} y2="-27" stroke="#D9A62C" strokeWidth={1.1} strokeLinecap="round" />
      ))}
      {[-86, 86].map((a) => (
        <Petal key={`s${a}`} angle={a} len={92} w={30} fill={`url(#${ids.pFront})`} />
      ))}
      {[-40, 40].map((a) => (
        <Petal key={`f${a}`} angle={a} len={90} w={34} fill={`url(#${ids.pFront})`} />
      ))}
      <Petal angle={0} len={84} w={36} fill={`url(#${ids.pFront})`} />
    </g>
  );
}

function LotusBud({ ids, x, y, angle = 0, scale = 1 }: { ids: Record<string, string>; x: number; y: number; angle?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d="M0 0 C-22 -16 -18 -52 0 -72 C18 -52 22 -16 0 0Z" fill={`url(#${ids.pBack})`} stroke={C.pinkDeep} strokeOpacity={0.3} strokeWidth={0.8} />
      <path d="M0 0 C-14 -12 -12 -42 2 -62 C12 -40 12 -12 0 0Z" fill={`url(#${ids.pFront})`} />
      <path d="M-10 -2 C-14 4 -6 8 0 6 C6 8 14 4 10 -2" fill={C.leaf} />
    </g>
  );
}

/** A closed, smooth outline around (cx, cy) with a gently rippled edge (quadratic midpoint spline). */
function wavyBlob(cx: number, cy: number, rx: number, ry: number, waves: number, amp: number, phase = 0, n = 84): string {
  const pts: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    const t = (i / n) * Math.PI * 2;
    const k = 1 + amp * Math.sin(waves * t + phase) + amp * 0.45 * Math.sin((waves * 2 + 1) * t + phase * 1.7);
    pts.push([cx + rx * k * Math.cos(t), cy + ry * k * Math.sin(t)]);
  }
  const f = (v: number) => v.toFixed(1);
  const mid = (a: [number, number], b: [number, number]) => `${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}`;
  const last = pts[n - 1] ?? [cx, cy];
  const first = pts[0] ?? [cx, cy];
  let d = `M${mid(last, first)}`;
  for (let i = 0; i < n; i++) {
    const p = pts[i] ?? first;
    const q = pts[(i + 1) % n] ?? first;
    d += ` Q${f(p[0])} ${f(p[1])} ${mid(p, q)}`;
  }
  return `${d}Z`;
}

// Computed once: the rippled lotus leaf (its underside shows as a pale band along the upper rim).
const LEAF_UNDER = wavyBlob(-8, -110, 112, 90, 9, 0.032, 0.4);
const LEAF_FACE = wavyBlob(-8, -103, 110, 88, 9, 0.032, 0.4);
const LEAF_SHEEN = wavyBlob(-18, -122, 66, 42, 7, 0.05, 1.1);
const LEAF_VEINS = [-172, -154, -136, -118, -100, -82, -64, -46, -28, -10, 14, 40, 70, 110, 140, 166].map((a) => {
  const r = (a * Math.PI) / 180;
  const k = a > 0 && a < 180 ? 0.5 : 0.92;
  return `M-6 -66 L${(-8 + Math.cos(r) * 106 * k).toFixed(1)} ${(-103 + 37 + Math.sin(r) * 84 * k).toFixed(1)}`;
});

/** A big standing lotus leaf, cupped, with a rippled rim; the stem meets it at the origin. */
function StandingLeaf({ ids, x, y, angle = 0, scale = 1 }: { ids: Record<string, string>; x: number; y: number; angle?: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
      <path d={LEAF_UNDER} fill="#AFD1BD" />
      <path d={LEAF_FACE} fill={`url(#${ids.leafBig})`} stroke="#24503F" strokeOpacity={0.22} strokeWidth={1.1} />
      <path d={LEAF_SHEEN} fill="#C9E3D4" opacity={0.3} />
      <g stroke={C.leafDark} strokeOpacity={0.2} strokeWidth={1.1} fill="none" strokeLinecap="round">
        {LEAF_VEINS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <circle cx="-6" cy="-66" r="3.2" fill="#A9CDB8" opacity={0.8} />
      <path d="M-6 -62 C-5 -46 -4 -32 -3 -19" stroke="#5F9278" strokeWidth={2.4} fill="none" strokeLinecap="round" opacity={0.45} />
    </g>
  );
}

/** A lotus pad floating flat on the water. */
function FloatingPad({ ids, x, y, scale = 1 }: { ids: Record<string, string>; x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale} ${scale * 0.32})`}>
      <path d="M0 0 L96 -14 A100 100 0 1 0 96 14Z" fill={`url(#${ids.pad})`} />
      {Array.from({ length: 14 }, (_, i) => (i * 360) / 14 + 12).map((a) => (
        <line key={a} x1="0" y1="0" x2={Math.cos((a * Math.PI) / 180) * 92} y2={Math.sin((a * Math.PI) / 180) * 92} stroke={C.leafDark} strokeOpacity={0.22} strokeWidth={2.4} />
      ))}
    </g>
  );
}

/** The lotus pond: an open flower, buds, standing leaves and a fine gold ring. */
export function LotusArt({ className, style, ring = true }: ArtProps & { ring?: boolean }) {
  const ids = useIds('pBack', 'pMid', 'pFront', 'leafBig', 'pad');
  return (
    <svg viewBox="0 0 420 560" className={className} style={style} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={ids.pBack} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FBE4E8" />
          <stop offset="0.55" stopColor="#EFA4B6" />
          <stop offset="1" stopColor="#C9567A" />
        </linearGradient>
        <linearGradient id={ids.pMid} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFF4F4" />
          <stop offset="0.6" stopColor="#F5BFCB" />
          <stop offset="1" stopColor="#DC7392" />
        </linearGradient>
        <linearGradient id={ids.pFront} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#FBDDE3" />
          <stop offset="1" stopColor="#E98DA6" />
        </linearGradient>
        <radialGradient id={ids.leafBig} cx="0.45" cy="0.55" r="0.7">
          <stop offset="0" stopColor="#8DBBA1" />
          <stop offset="0.6" stopColor="#4C8A6D" />
          <stop offset="1" stopColor="#2A5D49" />
        </radialGradient>
        <radialGradient id={ids.pad} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#A6CDB6" />
          <stop offset="1" stopColor="#3F7A62" />
        </radialGradient>
      </defs>

      {ring && <circle cx="236" cy="236" r="150" fill="none" stroke={C.gold} strokeWidth={1.4} strokeOpacity={0.85} />}

      {/* stems */}
      <g stroke="#5F9278" strokeLinecap="round" fill="none">
        <path d="M236 318 C238 400 226 470 214 560" strokeWidth={5} />
        <path d="M318 148 C326 230 300 330 270 560" strokeWidth={3.6} />
        <path d="M96 292 C110 360 150 440 170 560" strokeWidth={3.4} />
        <path d="M348 360 C340 430 320 500 300 560" strokeWidth={3.6} />
      </g>

      <StandingLeaf ids={ids} x={112} y={300} angle={-8} scale={0.95} />
      <StandingLeaf ids={ids} x={360} y={372} angle={14} scale={0.78} />
      <LotusBud ids={ids} x={318} y={150} angle={10} scale={0.9} />
      <LotusFlower ids={ids} x={236} y={322} scale={0.92} />
      <LotusBud ids={ids} x={152} y={214} angle={-22} scale={0.55} />

      <FloatingPad ids={ids} x={130} y={520} scale={0.95} />
      <FloatingPad ids={ids} x={330} y={540} scale={0.7} />
      <g stroke="#8DB9A3" strokeOpacity={0.55} strokeWidth={1.2} fill="none">
        <path d="M30 548 Q120 538 210 548" />
        <path d="M250 554 Q330 546 410 554" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Monogram                                                           */
/* ------------------------------------------------------------------ */

/** The couple's initials: a tall serif letter and a flowing script letter, tied with a gold loop. */
export function Monogram({ first, second, className, style }: ArtProps & { first: string; second: string }) {
  const ids = useIds('pBack', 'pMid', 'pFront', 'leafBig', 'pad', 'lg');
  return (
    <svg viewBox="0 0 240 240" className={className} style={style} role="img" aria-label={`${first} & ${second}`}>
      <defs>
        <linearGradient id={ids.lg} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={C.leafDark} />
          <stop offset="1" stopColor={C.leafLight} />
        </linearGradient>
        <linearGradient id={ids.pBack} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FBE4E8" />
          <stop offset="1" stopColor="#C9567A" />
        </linearGradient>
        <linearGradient id={ids.pFront} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E98DA6" />
        </linearGradient>
      </defs>
      {/* sprig on the left */}
      <path d="M62 196 C48 160 46 118 62 74" stroke={C.leaf} strokeWidth={1.6} fill="none" strokeLinecap="round" />
      <Leaf x={58} y={172} angle={-160} len={30} w={8} fill={`url(#${ids.lg})`} />
      <Leaf x={54} y={146} angle={-200} len={28} w={7} fill={`url(#${ids.lg})`} />
      <Leaf x={52} y={122} angle={-150} len={26} w={7} fill={`url(#${ids.lg})`} />
      <Leaf x={55} y={100} angle={-210} len={24} w={6} fill={`url(#${ids.lg})`} />
      <Leaf x={60} y={80} angle={-125} len={22} w={6} fill={`url(#${ids.lg})`} />

      <text x="112" y="150" textAnchor="middle" fontFamily="'Cormorant Garamond', Georgia, serif" fontWeight={600} fontSize={150} fill={C.forest}>
        {first}
      </text>
      <ellipse cx="128" cy="146" rx="64" ry="20" transform="rotate(-24 128 146)" fill="none" stroke={C.gold} strokeWidth={1.4} />
      <text x="142" y="196" textAnchor="middle" fontFamily="'Great Vibes', cursive" fontSize={124} fill={C.wine}>
        {second}
      </text>

      <LotusBud ids={ids} x={196} y={206} angle={24} scale={0.42} />
      <Leaf x={196} y={206} angle={-20} len={26} w={7} fill={`url(#${ids.lg})`} />
      <Leaf x={196} y={206} angle={40} len={22} w={6} fill={`url(#${ids.lg})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Small pieces                                                       */
/* ------------------------------------------------------------------ */

/** Thin gold rule with a diamond in the middle. */
export function GoldRule({ className }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className ?? ''}`} aria-hidden="true">
      <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold sm:w-20" />
      <span className="size-1.5 rotate-45 bg-gold" />
      <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold sm:w-20" />
    </div>
  );
}

/** A single rose petal (used by the drifting petals layer). */
export function PetalShape({ className, style, tone = 0 }: ArtProps & { tone?: number }) {
  const fills = ['#F2A9BA', '#EC93A9', '#F7C3CF'];
  return (
    <svg viewBox="0 0 20 14" className={className} style={style} aria-hidden="true">
      <path d="M1 8 C3 2 11 -1 18 3 C15 6 12 12 5 12.6 C2.6 12.8 0.6 10.8 1 8Z" fill={fills[tone % fills.length]} />
      <path d="M3 9 C7 6 11 5 15 4" stroke="#FFFFFF" strokeOpacity={0.5} strokeWidth={0.7} fill="none" />
    </svg>
  );
}
