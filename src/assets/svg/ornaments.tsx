/**
 * Hand-drawn SVG ornaments in the spirit of a Kutchi kankotri.
 * All are decorative (aria-hidden) and inherit `currentColor` where sensible.
 */
import { useId, type CSSProperties } from 'react';

const C = {
  maroon: '#7F1734',
  wine: '#3E0C1C',
  gold: '#C79A3B',
  goldSoft: '#E6C877',
  cream: '#FFF7EE',
  blush: '#F4D9D4',
  teal: '#0E6B6B',
  peacock: '#1D4E89',
  marigold: '#F2A007',
  orange: '#E2601A',
  leaf: '#2F6B4F',
  kumkum: '#B3122E',
};

/** Unique, CSS-safe id for gradients (duplicate ids break when one copy is hidden). */
function useUid(prefix: string): string {
  return `${prefix}${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
}

interface OrnamentProps {
  className?: string;
  style?: CSSProperties;
}

/* ------------------------------------------------------------------ */
/*  Ganesh: line art                                                  */
/* ------------------------------------------------------------------ */
export function Ganesh({ className, style, accent = C.gold }: OrnamentProps & { accent?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      style={style}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.3}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* halo */}
      <circle cx="60" cy="56" r="52" stroke={accent} strokeWidth={1} strokeDasharray="1.5 4" opacity={0.8} />
      {/* crown */}
      <path d="M44 41 C44 28 52 18 60 9 C68 18 76 28 76 41" fill={accent} fillOpacity={0.28} />
      <path d="M41 42 Q60 48 79 42" />
      <path d="M50 37 Q60 26 70 37" strokeWidth={1.5} />
      <path d="M60 17 v7" strokeWidth={1.5} />
      <circle cx="60" cy="6.5" r="2.6" fill="currentColor" stroke="none" />
      <circle cx="60" cy="31.5" r="1.8" fill={accent} stroke="none" />
      {/* ears */}
      <path d="M44 47 C33 37 16 40 14 55 C12 71 26 79 41 71" fill={accent} fillOpacity={0.12} />
      <path d="M40 53 C31 48 23 53 23 60 C23 66 30 69 37 66" strokeWidth={1.4} />
      <path d="M76 47 C87 37 104 40 106 55 C108 71 94 79 79 71" fill={accent} fillOpacity={0.12} />
      <path d="M80 53 C89 48 97 53 97 60 C97 66 90 69 83 66" strokeWidth={1.4} />
      {/* face */}
      <path d="M44 47 C42.5 57 44 64 47.5 70" />
      <path d="M76 47 C77.5 57 76 64 72.5 70" />
      {/* eyes */}
      <path d="M48.5 56 Q53 52.5 57.5 56 Q53 58 48.5 56Z" fill="currentColor" strokeWidth={1.2} />
      <path d="M62.5 56 Q67 52.5 71.5 56 Q67 58 62.5 56Z" fill="currentColor" strokeWidth={1.2} />
      {/* tilak */}
      <path d="M60 44.5 C62.2 47.5 62.2 50.5 60 53 C57.8 50.5 57.8 47.5 60 44.5Z" fill={C.kumkum} stroke="none" />
      {/* trunk, curling to the left */}
      <path d="M56 59 C55 71 57 82 53 90.5 C50 97 43.5 98.5 41.5 94 C39.8 90 43.5 87 46.5 89.5" />
      <path d="M64 59 C66 72 64.5 87 59.5 96 C54.5 105 41.5 107 36.5 99.5 C32.5 93 36.5 85.5 43 85.5" />
      <path d="M57.2 67 Q60.6 69 64.6 67" strokeWidth={1.2} />
      <path d="M57.2 75 Q60.6 77 64.6 75" strokeWidth={1.2} />
      <path d="M56.4 83 Q59.8 85 63.6 83" strokeWidth={1.2} />
      {/* tusks */}
      <path d="M65.5 66 C71.5 68 74.5 74 72.5 80.5" />
      <path d="M54.5 66 C50.5 67 49.2 70 50.2 72.5" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Swastik                                                           */
/* ------------------------------------------------------------------ */
export function Swastik({ className, style }: OrnamentProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path
        d="M12 3.5V20.5M3.5 12H20.5M12 3.5H19M20.5 12V19M12 20.5H5M3.5 12V5"
        fill="none"
        stroke="currentColor"
        strokeWidth={2.1}
        strokeLinecap="square"
      />
      <g fill="currentColor">
        <circle cx="16.2" cy="7.8" r="1.15" />
        <circle cx="16.2" cy="16.2" r="1.15" />
        <circle cx="7.8" cy="16.2" r="1.15" />
        <circle cx="7.8" cy="7.8" r="1.15" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Mangal kalash                                                     */
/* ------------------------------------------------------------------ */
export function Kalash({ className, style }: OrnamentProps) {
  const body = useUid('kb');
  const leaf = useUid('kl');
  const leaves = [-62, -32, 0, 32, 62];
  return (
    <svg viewBox="0 0 100 120" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={body} x1="0" x2="1">
          <stop offset="0" stopColor="#A87A26" />
          <stop offset="0.45" stopColor={C.goldSoft} />
          <stop offset="1" stopColor="#9A6E1F" />
        </linearGradient>
        <linearGradient id={leaf} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3F8A63" />
          <stop offset="1" stopColor={C.teal} />
        </linearGradient>
      </defs>
      {leaves.map((a) => (
        <g key={a} transform={`translate(50 44) rotate(${a})`}>
          <path d="M0 0 C7 -9 7 -25 0 -34 C-7 -25 -7 -9 0 0Z" fill={`url(#${leaf})`} />
          <path d="M0 -2 V-31" stroke="#BFE3C8" strokeOpacity={0.6} strokeWidth={0.8} />
        </g>
      ))}
      {/* coconut */}
      <ellipse cx="50" cy="29" rx="11.5" ry="12.5" fill="#8A5A2B" />
      <path d="M44 20 Q50 12 56 20" stroke="#5E3A17" strokeWidth={1.4} fill="none" />
      <path d="M39 33 Q50 38 61 33" stroke={C.kumkum} strokeWidth={3} fill="none" />
      {/* rim + neck */}
      <ellipse cx="50" cy="45" rx="20" ry="4.2" fill={C.goldSoft} stroke="#8C6A2A" strokeWidth={1} />
      <path d="M38 46 C38 51 42.5 53 42.5 57 H57.5 C57.5 53 62 51 62 46Z" fill={`url(#${body})`} stroke="#8C6A2A" strokeWidth={1} />
      {/* body */}
      <path
        d="M42.5 57 C22 61 17.5 85 27.5 99 C33.5 107 66.5 107 72.5 99 C82.5 85 78 61 57.5 57Z"
        fill={`url(#${body})`}
        stroke="#8C6A2A"
        strokeWidth={1.2}
      />
      <path d="M24 73 Q50 80 76 73" stroke={C.maroon} strokeWidth={3} fill="none" />
      <g fill={C.cream}>
        {[30, 38, 46, 54, 62, 70].map((x) => (
          <circle key={x} cx={x} cy={75.5 + (x === 30 || x === 70 ? -1 : 0.6)} r="1" />
        ))}
      </g>
      <g transform="translate(43 82) scale(0.58)" color={C.maroon}>
        <path
          d="M12 3.5V20.5M3.5 12H20.5M12 3.5H19M20.5 12V19M12 20.5H5M3.5 12V5"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
        />
      </g>
      <ellipse cx="50" cy="104.5" rx="16" ry="3.2" fill="#8C6A2A" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Diya: clay lamp with a living flame                               */
/* ------------------------------------------------------------------ */
export function Diya({ className, style, still = false }: OrnamentProps & { still?: boolean }) {
  const glow = useUid('dg');
  const flame = useUid('df');
  const clay = useUid('dc');
  const flameSvg = (
    <>
      <defs>
        <radialGradient id={flame} cx="0.5" cy="0.72" r="0.7">
          <stop offset="0" stopColor="#FFFBE6" />
          <stop offset="0.35" stopColor="#FFD54A" />
          <stop offset="0.75" stopColor={C.marigold} />
          <stop offset="1" stopColor="#D9480F" />
        </radialGradient>
      </defs>
      <path d="M40 9 C46.5 19 49 28.5 40 39 C31 28.5 33.5 19 40 9Z" fill={`url(#${flame})`} />
      <path d="M40 24 C42.4 28 42.6 32 40 36.5 C37.4 32 37.6 28 40 24Z" fill="#FFFDF0" opacity={0.85} />
    </>
  );
  const body = (
    <>
      <path d="M39.4 38.5 V43" stroke="#3B1A0A" strokeWidth={1.4} />
      <path d="M11 43 C14 61 66 61 69 43Z" fill={`url(#${clay})`} />
      <ellipse cx="40" cy="43" rx="29" ry="4.2" fill={C.goldSoft} />
      <ellipse cx="40" cy="43.2" rx="24" ry="2.6" fill="#8C5A12" opacity={0.55} />
      <g fill={C.goldSoft}>
        {[22, 31, 40, 49, 58].map((x, i) => (
          <circle key={x} cx={x} cy={i === 0 || i === 4 ? 50 : 52.5} r="1.4" />
        ))}
      </g>
      <ellipse cx="40" cy="60" rx="12" ry="2.4" fill="#6E1B1B" />
    </>
  );
  const clayDef = (
    <linearGradient id={clay} x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#B5452C" />
      <stop offset="1" stopColor="#6E1B1B" />
    </linearGradient>
  );

  if (still) {
    return (
      <svg viewBox="0 0 80 80" className={className} style={style} aria-hidden="true">
        <defs>
          <radialGradient id={glow}>
            <stop offset="0" stopColor="#FFD98A" stopOpacity="0.9" />
            <stop offset="0.5" stopColor={C.marigold} stopOpacity="0.25" />
            <stop offset="1" stopColor={C.marigold} stopOpacity="0" />
          </radialGradient>
          {clayDef}
        </defs>
        <circle cx="40" cy="30" r="27" fill={`url(#${glow})`} />
        {flameSvg}
        {body}
      </svg>
    );
  }

  // Animated: the glow and the flame are their own layers, animated with opacity/transform only,
  // so the browser never has to repaint the lamp itself.
  return (
    <span className={`relative inline-block ${className ?? ''}`} style={style} aria-hidden="true">
      <span
        className="anim-glow absolute left-[16.25%] top-[3.75%] h-[67.5%] w-[67.5%] rounded-full"
        style={{ background: 'radial-gradient(closest-side, rgba(255,217,138,.9), rgba(242,160,7,.25) 50%, rgba(242,160,7,0))' }}
      />
      <svg viewBox="0 0 80 80" className="anim-flicker absolute inset-0 h-full w-full" style={{ transformOrigin: '50% 49%' }}>
        {flameSvg}
      </svg>
      <svg viewBox="0 0 80 80" className="absolute inset-0 h-full w-full">
        <defs>{clayDef}</defs>
        {body}
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Mor-pankh: peacock feather                                        */
/* ------------------------------------------------------------------ */
const FEATHER = (() => {
  const halfWidth = (y: number) => {
    if (y < 60) return 24 * Math.sin(((y - 8) / 52) * (Math.PI / 2));
    return 24 * Math.max(0, 1 - (y - 60) / 118) ** 0.7;
  };
  const left: string[] = [];
  const right: string[] = [];
  const edgeL: string[] = [];
  const edgeR: string[] = [];
  for (let y = 12; y <= 174; y += 2.3) {
    const w = halfWidth(y);
    const lift = 7 + w * 0.32;
    const tipY = (y - lift).toFixed(1);
    const midY = (y - lift * 0.35).toFixed(1);
    left.push(`M30 ${y.toFixed(1)}Q${(30 - w * 0.5).toFixed(1)} ${midY} ${(30 - w).toFixed(1)} ${tipY}`);
    right.push(`M30 ${y.toFixed(1)}Q${(30 + w * 0.5).toFixed(1)} ${midY} ${(30 + w).toFixed(1)} ${tipY}`);
    edgeL.push(`${(30 - w).toFixed(1)} ${tipY}`);
    edgeR.push(`${(30 + w).toFixed(1)} ${tipY}`);
  }
  return {
    barbs: left.concat(right).join(''),
    vane: `M30 6L${edgeL.join('L')}L30 174L${edgeR.reverse().join('L')}Z`,
  };
})();

/** The feather as an SVG group, drawn in a 60 × 200 box. */
export function FeatherShape({ uid }: { uid: string }) {
  return (
    <g>
      <defs>
        <linearGradient id={`${uid}v`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#2F7D5A" />
          <stop offset="0.5" stopColor={C.teal} />
          <stop offset="1" stopColor="#7A8A3A" />
        </linearGradient>
      </defs>
      <path d={FEATHER.vane} fill={`url(#${uid}v)`} opacity={0.28} />
      <path d={FEATHER.barbs} stroke={`url(#${uid}v)`} strokeWidth={0.95} fill="none" strokeLinecap="round" />
      <path d="M30 198 Q31.2 120 30 22" stroke="#8C6A2A" strokeWidth={1.4} fill="none" strokeLinecap="round" />
      <ellipse cx="30" cy="47" rx="16.5" ry="20.5" fill={C.gold} opacity={0.95} />
      <ellipse cx="30" cy="47.5" rx="13.4" ry="16.8" fill="#2F7D5A" />
      <ellipse cx="30" cy="48" rx="10.2" ry="13" fill={C.teal} />
      <path d="M30 37.5 C35.6 35.4 38.4 42.6 36.2 49.4 C34.6 54.6 31.4 57.6 30 58.6 C28.6 57.6 25.4 54.6 23.8 49.4 C21.6 42.6 24.4 35.4 30 37.5Z" fill={C.peacock} />
      <ellipse cx="30" cy="46" rx="3.6" ry="4.6" fill="#0A1E3F" />
      <ellipse cx="28.6" cy="43.6" rx="1.1" ry="1.5" fill="#BFE6F2" opacity={0.7} />
    </g>
  );
}

export function MorPankh({ className, style }: OrnamentProps) {
  const uid = useUid('mp');
  return (
    <svg viewBox="0 0 60 200" className={className} style={style} aria-hidden="true">
      <FeatherShape uid={uid} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Corner ornament (top-left; mirror it with CSS for other corners)  */
/* ------------------------------------------------------------------ */
export function CornerOrnament({ className, style, accent = C.gold }: OrnamentProps & { accent?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={className}
      style={style}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 68 V18 Q4 4 18 4 H68" strokeWidth={2} />
      <path d="M11 56 V22 Q11 11 22 11 H56" strokeWidth={1} />
      {/* rosette */}
      <g transform="translate(24 24)">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((r) => (
          <ellipse key={r} cx="0" cy="-5.4" rx="2.3" ry="4.3" transform={`rotate(${r})`} fill={accent} fillOpacity={0.55} strokeWidth={0.9} />
        ))}
        <circle r="2.4" fill="currentColor" stroke="none" />
      </g>
      {/* curling tendrils */}
      <path d="M33 24 C41 19.5 48.5 23 47.4 28.4 C46.6 32 41.6 32.2 41.4 28.8 C41.3 26.8 43.4 26 44.6 27.2" strokeWidth={1.3} />
      <path d="M24 33 C19.5 41 23 48.5 28.4 47.4 C32 46.6 32.2 41.6 28.8 41.4 C26.8 41.3 26 43.4 27.2 44.6" strokeWidth={1.3} />
      {/* leaves */}
      <path d="M52 19 C57 14.5 63 15 66.5 19 C63 22.6 57 23 52 19Z" fill={accent} fillOpacity={0.6} strokeWidth={1} />
      <path d="M19 52 C14.5 57 15 63 19 66.5 C22.6 63 23 57 19 52Z" fill={accent} fillOpacity={0.6} strokeWidth={1} />
      <g fill="currentColor" stroke="none">
        <circle cx="75" cy="4" r="2.2" />
        <circle cx="83" cy="4" r="1.3" />
        <circle cx="89" cy="4" r="0.9" />
        <circle cx="4" cy="75" r="2.2" />
        <circle cx="4" cy="83" r="1.3" />
        <circle cx="4" cy="89" r="0.9" />
      </g>
    </svg>
  );
}

/** Four corner ornaments placed inside a positioned parent. */
export function Corners({
  size = '13%',
  inset = '5%',
  color,
  accent,
}: {
  size?: string;
  inset?: string;
  color?: string;
  accent?: string;
}) {
  const base: CSSProperties = { position: 'absolute', width: size, height: size, color };
  return (
    <>
      <CornerOrnament accent={accent} style={{ ...base, top: inset, left: inset }} />
      <CornerOrnament accent={accent} style={{ ...base, top: inset, right: inset, transform: 'scaleX(-1)' }} />
      <CornerOrnament accent={accent} style={{ ...base, bottom: inset, left: inset, transform: 'scaleY(-1)' }} />
      <CornerOrnament accent={accent} style={{ ...base, bottom: inset, right: inset, transform: 'scale(-1,-1)' }} />
    </>
  );
}

/* ------------------------------------------------------------------ */
/*  Hanging brass lantern (kandil)                                    */
/* ------------------------------------------------------------------ */
export function Lantern({ className, style, still = false }: OrnamentProps & { still?: boolean }) {
  const glow = useUid('lg');
  const halo = useUid('lh');
  // Swing and glow run on wrapper elements (transform/opacity), so the SVG is painted once.
  return (
    <span className={`block ${still ? '' : 'anim-swing'} ${className ?? ''}`} style={{ transformOrigin: '50% 0', ...style }} aria-hidden="true">
      {still ? null : (
        <span
          className="anim-glow absolute left-[-15%] top-[33.3%] h-[39.4%] w-[130%] rounded-full"
          style={{ background: 'radial-gradient(closest-side, rgba(255,207,107,.55), rgba(255,207,107,0))' }}
        />
      )}
      <svg viewBox="0 0 40 132" className="relative h-full w-full" overflow="visible">
        <defs>
          <radialGradient id={glow} cx="0.5" cy="0.55" r="0.6">
            <stop offset="0" stopColor="#FFF1C2" />
            <stop offset="0.5" stopColor="#FFC94D" />
            <stop offset="1" stopColor={C.orange} />
          </radialGradient>
          <radialGradient id={halo}>
            <stop offset="0" stopColor="#FFCF6B" stopOpacity="0.55" />
            <stop offset="1" stopColor="#FFCF6B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <line x1="20" y1="-40" x2="20" y2="34" stroke={C.gold} strokeWidth={1} />
        <circle cx="20" cy="36.5" r="2.5" stroke={C.gold} fill="none" strokeWidth={1.2} />
        {still && <circle cx="20" cy="70" r="26" fill={`url(#${halo})`} />}
        <path d="M10.5 49 L20 39 L29.5 49Z" fill={C.gold} />
        <rect x="8.5" y="49" width="23" height="3" rx="1" fill={C.goldSoft} />
        <path d="M9 52 H31 L34.5 70 L29.5 88 H10.5 L5.5 70Z" fill="#240610" stroke={C.gold} strokeWidth={1.2} />
        <path d="M12 55 H28 L30.8 70 L26.8 85 H13.2 L9.2 70Z" fill={`url(#${glow})`} />
        <g stroke={C.gold} strokeWidth={0.9} fill="none">
          <path d="M20 52 V88" />
          <path d="M5.5 70 H34.5" />
          <path d="M12.5 55 L20 62 L27.5 55 M12.5 85 L20 78 L27.5 85 M9.5 70 L14 62 M30.5 70 L26 62 M9.5 70 L14 78 M30.5 70 L26 78" />
        </g>
        <rect x="8.5" y="87.5" width="23" height="2.6" rx="1" fill={C.goldSoft} />
        <path d="M11 90 L20 99 L29 90Z" fill={C.gold} />
        <line x1="20" y1="99" x2="20" y2="106" stroke={C.maroon} strokeWidth={1.4} />
        <path d="M20 104 C23.5 108.5 23.5 114.5 20 118.5 C16.5 114.5 16.5 108.5 20 104Z" fill={C.maroon} />
        <g stroke={C.maroon} strokeWidth={0.8}>
          <path d="M18 118 L16.5 127 M20 118.5 V129 M22 118 L23.5 127" />
        </g>
      </svg>
    </span>
  );
}

/* ------------------------------------------------------------------ */
/*  Toran: door hanging with mango leaves, bandhani flaps, marigolds  */
/* ------------------------------------------------------------------ */
export function Toran({ className, style, scale = 1 }: OrnamentProps & { scale?: number }) {
  const pat = useUid('tp');
  const h = Math.round(64 * scale);
  return (
    <svg className={className} style={style} width="100%" height={h} aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={pat} width={64} height={64} patternUnits="userSpaceOnUse" patternTransform={`scale(${scale})`}>
          <rect width="64" height="11" fill={C.maroon} />
          <path d="M0 2 H64 M0 9 H64" stroke={C.goldSoft} strokeWidth={0.9} />
          <g fill={C.goldSoft}>
            {[4, 12, 20, 28, 36, 44, 52, 60].map((x) => (
              <circle key={x} cx={x} cy="5.5" r="1.1" />
            ))}
          </g>
          {/* flaps */}
          <path d="M0 11 L16 29 L32 11Z" fill={C.wine} stroke={C.gold} strokeWidth={0.7} />
          <g fill={C.blush} opacity={0.85}>
            <circle cx="12" cy="15" r="0.9" />
            <circle cx="20" cy="15" r="0.9" />
            <circle cx="16" cy="20" r="0.9" />
            <circle cx="16" cy="15.5" r="0.6" />
          </g>
          <path d="M32 11 L48 29 L64 11Z" fill={C.marigold} stroke="#B06A00" strokeWidth={0.7} />
          <g fill={C.maroon}>
            <circle cx="44" cy="15" r="0.9" />
            <circle cx="52" cy="15" r="0.9" />
            <circle cx="48" cy="20" r="0.9" />
          </g>
          {/* mango leaf */}
          <path d="M32 11 C37.5 23 37.5 41 32 53 C26.5 41 26.5 23 32 11Z" fill={C.leaf} />
          <path d="M32 14 V50" stroke="#A7D3B4" strokeOpacity={0.7} strokeWidth={0.7} />
          {/* marigold drops */}
          <path d="M16 29 V36 M48 29 V36" stroke={C.gold} strokeWidth={0.8} />
          <circle cx="16" cy="40" r="5" fill={C.marigold} />
          <circle cx="16" cy="40" r="3.4" fill="none" stroke="#C2560B" strokeWidth={0.8} strokeDasharray="1.2 1.2" />
          <circle cx="48" cy="40" r="5" fill={C.orange} />
          <circle cx="48" cy="40" r="3.4" fill="none" stroke="#8A2E05" strokeWidth={0.8} strokeDasharray="1.2 1.2" />
          <path d="M16 45 V49 M48 45 V49" stroke={C.gold} strokeWidth={0.8} />
          <path d="M13.5 49 Q16 55 18.5 49Z M45.5 49 Q48 55 50.5 49Z" fill={C.gold} />
        </pattern>
      </defs>
      <rect width="100%" height={h} fill={`url(#${pat})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Abhla (mirror-work) divider with bandhani dots                    */
/* ------------------------------------------------------------------ */
export function AbhlaDivider({ className, style, tone = 'light' }: OrnamentProps & { tone?: 'light' | 'dark' }) {
  const mirror = useUid('am');
  const line = tone === 'dark' ? C.goldSoft : C.gold;
  const stitch = tone === 'dark' ? C.goldSoft : C.maroon;
  const clusters = [62, 96, 224, 258];
  return (
    <svg viewBox="0 0 320 40" className={className} style={style} aria-hidden="true">
      <defs>
        <radialGradient id={mirror} cx="0.38" cy="0.34" r="0.75">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="0.55" stopColor="#D9E2E6" />
          <stop offset="1" stopColor="#9FB0B8" />
        </radialGradient>
      </defs>
      <path d="M24 20 H128 M192 20 H296" stroke={line} strokeWidth={1} />
      <path d="M20 20 l4 -4 l4 4 l-4 4Z M292 20 l4 -4 l4 4 l-4 4Z" fill={line} />
      {clusters.map((x) => (
        <g key={x} fill={stitch}>
          <circle cx={x} cy="15.5" r="1.5" />
          <circle cx={x} cy="24.5" r="1.5" />
          <circle cx={x - 4.5} cy="20" r="1.5" />
          <circle cx={x + 4.5} cy="20" r="1.5" />
        </g>
      ))}
      {[136, 184].map((x) => (
        <g key={x}>
          <circle cx={x} cy="20" r="3.6" fill={`url(#${mirror})`} />
          <circle cx={x} cy="20" r="5" fill="none" stroke={stitch} strokeWidth={0.9} strokeDasharray="1.4 1.2" />
        </g>
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const a = (i * Math.PI) / 4;
        return (
          <ellipse
            key={i}
            cx={160 + Math.cos(a) * 15.5}
            cy={20 + Math.sin(a) * 15.5}
            rx="3.2"
            ry="1.8"
            transform={`rotate(${(i * 45).toFixed(0)} ${160 + Math.cos(a) * 15.5} ${20 + Math.sin(a) * 15.5})`}
            fill={i % 2 ? C.teal : C.marigold}
          />
        );
      })}
      <circle cx="160" cy="20" r="9.5" fill={`url(#${mirror})`} />
      <circle cx="160" cy="20" r="11.6" fill="none" stroke={stitch} strokeWidth={1.3} strokeDasharray="2 1.6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Ajrakh-style repeating border                                     */
/* ------------------------------------------------------------------ */
export function AjrakhBorder({ className, style, height = 18 }: OrnamentProps & { height?: number }) {
  const pat = useUid('aj');
  const k = height / 18;
  return (
    <svg className={className} style={style} width="100%" height={height} aria-hidden="true">
      <defs>
        <pattern id={pat} width={36} height={18} patternUnits="userSpaceOnUse" patternTransform={`scale(${k})`}>
          <rect width="36" height="18" fill={C.maroon} />
          <path d="M0 1.6 H36 M0 16.4 H36" stroke={C.cream} strokeWidth={0.9} />
          <path d="M18 3.6 L25.2 9 L18 14.4 L10.8 9Z" fill={C.peacock} stroke={C.cream} strokeWidth={0.8} />
          <circle cx="18" cy="9" r="1.5" fill={C.cream} />
          <path d="M0 5 L3.6 9 L0 13Z M36 5 L32.4 9 L36 13Z" fill={C.goldSoft} />
          <g fill={C.goldSoft}>
            <circle cx="6.5" cy="5" r="0.9" />
            <circle cx="6.5" cy="13" r="0.9" />
            <circle cx="29.5" cy="5" r="0.9" />
            <circle cx="29.5" cy="13" r="0.9" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height={height} fill={`url(#${pat})`} />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Genda (marigold) garland swags                                    */
/* ------------------------------------------------------------------ */
export function GendaGarland({ className, style, swags = 5 }: OrnamentProps & { swags?: number }) {
  const W = swags * 200;
  const flowers: { x: number; y: number; c: string }[] = [];
  for (let s = 0; s < swags; s++) {
    const x0 = s * 200;
    const x1 = x0 + 200;
    const cx = x0 + 100;
    const y0 = 8;
    const cy = y0 + 84;
    for (let i = 1; i < 18; i++) {
      const t = i / 18;
      const x = (1 - t) ** 2 * x0 + 2 * (1 - t) * t * cx + t * t * x1;
      const y = (1 - t) ** 2 * y0 + 2 * (1 - t) * t * cy + t * t * y0;
      flowers.push({ x, y, c: i % 2 ? C.marigold : C.orange });
    }
  }
  const knots = Array.from({ length: swags + 1 }, (_, i) => i * 200);
  return (
    <svg viewBox={`-10 0 ${W + 20} 96`} className={className} style={style} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      {flowers.map((f, i) => (
        <g key={i}>
          <circle cx={f.x} cy={f.y} r="7.2" fill={f.c} />
          <circle cx={f.x} cy={f.y} r="4.6" fill="none" stroke="#9A3D06" strokeOpacity={0.55} strokeWidth={1} strokeDasharray="1.6 1.4" />
        </g>
      ))}
      {knots.map((x) => (
        <g key={x}>
          <path d={`M${x} 8 C${x - 12} 14 ${x - 14} 26 ${x - 6} 34 C${x - 4} 24 ${x - 4} 16 ${x} 8Z`} fill={C.leaf} />
          <path d={`M${x} 8 C${x + 12} 14 ${x + 14} 26 ${x + 6} 34 C${x + 4} 24 ${x + 4} 16 ${x} 8Z`} fill={C.leaf} />
          <circle cx={x} cy="9" r="8" fill={C.kumkum} />
          <circle cx={x} cy="9" r="4" fill={C.goldSoft} />
          <line x1={x} y1="17" x2={x} y2="58" stroke={C.gold} strokeWidth={1.2} />
          <circle cx={x} cy="30" r="6" fill={C.marigold} />
          <circle cx={x} cy="44" r="6" fill={C.orange} />
          <path d={`M${x - 5} 58 Q${x} 72 ${x + 5} 58Z`} fill={C.gold} />
          <circle cx={x} cy="70" r="1.8" fill={C.gold} />
        </g>
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Small pieces                                                      */
/* ------------------------------------------------------------------ */

/** The ⟡ between the couple's names. */
export function CoupleKnot({ className, style }: OrnamentProps) {
  return (
    <svg viewBox="0 0 48 24" className={className} style={style} aria-hidden="true">
      <path d="M4.5 12 H12.5 M35.5 12 H43.5" stroke={C.gold} strokeWidth={1.2} />
      <circle cx="3" cy="12" r="1.5" fill={C.gold} />
      <circle cx="45" cy="12" r="1.5" fill={C.gold} />
      <path d="M24 1.5 Q25.6 10.4 34.5 12 Q25.6 13.6 24 22.5 Q22.4 13.6 13.5 12 Q22.4 10.4 24 1.5Z" fill={C.gold} stroke={C.maroon} strokeWidth={0.8} />
      <circle cx="24" cy="12" r="1.8" fill={C.maroon} />
    </svg>
  );
}

/** Krishna's bansuri with a mor-pankh tucked in. */
export function Bansuri({ className, style }: OrnamentProps) {
  const uid = useUid('bs');
  const wood = `${uid}w`;
  return (
    <svg viewBox="0 0 260 90" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id={wood} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={C.goldSoft} />
          <stop offset="0.6" stopColor={C.gold} />
          <stop offset="1" stopColor="#8C6A2A" />
        </linearGradient>
      </defs>
      <g transform="rotate(-8 130 50)">
        <rect x="18" y="46" width="226" height="10" rx="5" fill={`url(#${wood})`} stroke="#7A5A1E" strokeWidth={0.8} />
        {[40, 50, 222].map((x) => (
          <rect key={x} x={x} y="46" width="4" height="10" fill={C.maroon} />
        ))}
        {[120, 136, 152, 168, 184, 200].map((x) => (
          <circle key={x} cx={x} cy="51" r="2" fill={C.wine} />
        ))}
        <path d="M46 56 C44 66 46 72 44 78" stroke={C.maroon} strokeWidth={1.2} fill="none" />
        <path d="M44 76 C48 80 47 86 44 89 C41 86 40 80 44 76Z" fill={C.maroon} />
      </g>
      <g transform="translate(2 78) rotate(-76) scale(0.62)">
        <FeatherShape uid={uid} />
      </g>
    </svg>
  );
}

/** Arched window outline used behind event icons. */
export function ArchWindow({ className, style }: OrnamentProps) {
  return (
    <svg viewBox="0 0 60 76" className={className} style={style} aria-hidden="true" fill="none">
      <path
        d="M3 75 V32 C3 27 5.5 24.5 8.5 23 C9 15 15 9.5 21.5 9.5 C23.5 4.5 26.5 1.8 30 1 C33.5 1.8 36.5 4.5 38.5 9.5 C45 9.5 51 15 51.5 23 C54.5 24.5 57 27 57 32 V75Z"
        fill={C.cream}
        stroke={C.gold}
        strokeWidth={1.6}
      />
      <path
        d="M8 75 V34 C8 30.5 9.8 28.6 12.2 27.6 C12.6 21 17.4 16.6 22.6 16.6 C24.4 11.8 27 9.4 30 8.8 C33 9.4 35.6 11.8 37.4 16.6 C42.6 16.6 47.4 21 47.8 27.6 C50.2 28.6 52 30.5 52 34 V75"
        stroke={C.maroon}
        strokeOpacity={0.45}
        strokeWidth={1}
      />
    </svg>
  );
}
