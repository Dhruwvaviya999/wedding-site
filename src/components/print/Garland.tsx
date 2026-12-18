import { useId, type CSSProperties } from 'react';
import { JasmineStrand } from '../../assets/svg/botanicals';

/**
 * A static jasmine garland for the print pages: a leafy branch along the top edge with
 * strings of jasmine, rose buds and brass bells hanging from it. Sized in cqi so it scales
 * with the page; `w` is the width of the branch in cqi and every other measure follows it.
 */
export interface StrandSpec {
  /** Left edge of the string, in % of the garland width. */
  x: number;
  beads: number;
  bell?: boolean;
}

const LEAF_DARK = '#2F6550';
const LEAF = '#4E8A6E';
const LEAF_LIGHT = '#9CC6AE';

/** Branch height (in % of the garland width) at a given x (0–100). */
function branchY(x: number) {
  return 2.4 + x * 0.12 + Math.sin((x / 100) * Math.PI) * 2.2;
}

function leafD(len: number, w: number) {
  return `M0 0 C${len * 0.22} ${-w} ${len * 0.68} ${-w * 1.05} ${len} 0 C${len * 0.68} ${w * 0.95} ${len * 0.22} ${w} 0 0Z`;
}

/* [x along the branch, angle, length, width, tone] */
const LEAVES: [number, number, number, number, 0 | 1 | 2][] = [
  [-2, 160, 12, 3.2, 1],
  [1, 118, 13, 3.4, 0],
  [5, 28, 14, 3.6, 1],
  [8, -34, 11, 3, 2],
  [12, 142, 12, 3.2, 1],
  [16, 64, 15, 3.8, 0],
  [21, -18, 12, 3.2, 1],
  [25, 108, 13, 3.4, 0],
  [30, 22, 14, 3.6, 2],
  [34, 152, 11, 3, 1],
  [39, 74, 13, 3.4, 0],
  [44, -36, 11, 3, 1],
  [49, 122, 12, 3.2, 2],
  [54, 26, 13, 3.4, 0],
  [60, 88, 12, 3.2, 1],
  [66, -14, 11, 3, 2],
  [72, 138, 10, 2.8, 0],
  [78, 40, 11, 3, 1],
  [85, 98, 9, 2.6, 2],
  [92, 12, 9, 2.6, 0],
  [98, 58, 8, 2.4, 1],
];

function Flower({ x, y, r, turn = 0 }: { x: number; y: number; r: number; turn?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn}) scale(${r})`}>
      {[0, 72, 144, 216, 288].map((a) => (
        <ellipse key={a} cy="-1" rx="0.62" ry="1.05" transform={`rotate(${a})`} fill="#FFFDF7" stroke="#E2D9C2" strokeWidth={0.12} />
      ))}
      <circle r="0.34" fill="#E8D98A" />
    </g>
  );
}

function Bud({ x, y, angle }: { x: number; y: number; angle: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d="M0 0 C-1.3 -0.9 -1.2 -3 0 -4.2 C1.2 -3 1.3 -0.9 0 0Z" fill="#E58FA6" />
      <path d="M-0.9 0.2 C-0.4 -0.8 0.4 -0.8 0.9 0.2Z" fill={LEAF} />
    </g>
  );
}

function Branch({ strands, sw }: { strands: StrandSpec[]; sw: number }) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, '');
  const g = [`gd${uid}`, `gm${uid}`, `gl${uid}`];
  return (
    <svg viewBox="-8 -8 116 34" className="absolute top-0 left-[-8%] -mt-[8%] w-[116%] overflow-visible" aria-hidden="true">
      <defs>
        <linearGradient id={g[0]} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor={LEAF_DARK} />
          <stop offset="0.7" stopColor={LEAF} />
          <stop offset="1" stopColor={LEAF_LIGHT} />
        </linearGradient>
        <linearGradient id={g[1]} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3D7660" />
          <stop offset="1" stopColor="#A9CDB8" />
        </linearGradient>
        <linearGradient id={g[2]} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#5E9784" stopOpacity="0.85" />
          <stop offset="1" stopColor="#CFE4D7" stopOpacity="0.8" />
        </linearGradient>
      </defs>
      <path
        d={`M-8 ${branchY(-8)} ${Array.from({ length: 23 }, (_, i) => -6 + i * 5)
          .map((x) => `L${x} ${branchY(x).toFixed(2)}`)
          .join(' ')}`}
        stroke="#6B5A3A"
        strokeWidth={0.7}
        fill="none"
        strokeLinecap="round"
      />
      {LEAVES.map(([x, a, l, w, tone]) => (
        <g key={`${x}-${a}`} transform={`translate(${x} ${branchY(x).toFixed(2)}) rotate(${a})`}>
          <path d={leafD(l, w)} fill={`url(#${g[tone]})`} />
          <path d={`M${l * 0.05} 0 Q${l * 0.5} ${-w * 0.12} ${l * 0.92} 0`} stroke={LEAF_DARK} strokeOpacity={0.3} strokeWidth={0.22} fill="none" />
        </g>
      ))}
      {strands.map((s, i) => {
        const cx = s.x + sw / 2;
        const y = branchY(cx);
        return (
          <g key={s.x}>
            <Flower x={cx - 1.6} y={y - 0.6} r={1.25} turn={i * 17} />
            <Flower x={cx + 1.5} y={y + 0.3} r={1.05} turn={i * 29 + 10} />
            <Bud x={cx + 0.2} y={y - 1.2} angle={i % 2 ? 24 : -22} />
          </g>
        );
      })}
      <Flower x={-3} y={branchY(-3) + 1} r={1.1} turn={20} />
      <Bud x={88} y={branchY(88) - 0.6} angle={30} />
    </svg>
  );
}

export function Garland({
  w,
  strands,
  side = 'left',
  sw = 10,
  className = '',
  style,
}: {
  /** Width of the garland in cqi. */
  w: number;
  strands: StrandSpec[];
  side?: 'left' | 'right';
  /** Width of one string, in % of the garland width. */
  sw?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const u = w / 100;
  return (
    <div
      className={`absolute ${className}`}
      style={{ width: `${w}cqi`, height: `${w * 0.3}cqi`, transform: side === 'right' ? 'scaleX(-1)' : undefined, ...style }}
      aria-hidden="true"
    >
      {strands.map((s) => (
        <JasmineStrand
          key={s.x}
          beads={s.beads}
          bell={s.bell ?? true}
          className="absolute"
          style={{ left: `${s.x * u}cqi`, top: `${(branchY(s.x + sw / 2) - 0.4) * u}cqi`, width: `${sw * u}cqi` }}
        />
      ))}
      <Branch strands={strands} sw={sw} />
    </div>
  );
}
