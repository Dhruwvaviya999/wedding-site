import type { ReactNode } from 'react';
import type { EventIcon } from '../../data/wedding';

const KUMKUM = '#B3122E';
const GOLD = '#C79A3B';
const MARIGOLD = '#F2A007';

/** Line icons for each ritual, drawn on a 32 × 32 grid in currentColor with small coloured accents. */
export function EventGlyph({ icon, className }: { icon: EventIcon; className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      className={className}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {GLYPHS[icon]}
    </svg>
  );
}

const GLYPHS: Record<EventIcon, ReactNode> = {
  // Thali with kumkum tilak and rice.
  chandla: (
    <>
      <path d="M16 4.5 C18.6 8.2 18.6 11.4 16 13.6 C13.4 11.4 13.4 8.2 16 4.5Z" fill={KUMKUM} stroke="none" />
      <ellipse cx="16" cy="22" rx="12" ry="4.6" />
      <ellipse cx="16" cy="21.4" rx="8" ry="2.4" strokeWidth={1} />
      <circle cx="13" cy="21" r="0.9" fill={KUMKUM} stroke="none" />
      <circle cx="17.5" cy="20.6" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="20" cy="21.8" r="0.8" fill="currentColor" stroke="none" />
      <circle cx="15" cy="22.4" r="0.7" fill="currentColor" stroke="none" />
    </>
  ),
  // Lagna patrika scroll with a pen.
  lagan: (
    <>
      <path d="M8 7 H21 V24 H8Z" />
      <path d="M8 7 C5 7 5 11 8 11 M8 24 C5 24 5 20 8 20" />
      <path d="M11 12 H18 M11 15.5 H18 M11 19 H15.5" strokeWidth={1.2} />
      <path d="M27 9 L18.5 26.5 L17.6 29 L19.6 27.2 L28.2 10Z" fill={GOLD} fillOpacity={0.35} />
      <circle cx="14.5" cy="9.5" r="0.9" fill={KUMKUM} stroke="none" />
    </>
  ),
  // Simplified Ganesh.
  ganesh: (
    <>
      <path d="M12.5 10.5 C12.5 7 14.3 4.6 16 3 C17.7 4.6 19.5 7 19.5 10.5" fill={GOLD} fillOpacity={0.35} />
      <path d="M11.8 11 Q16 12.6 20.2 11" />
      <path d="M12.4 12.5 C9 9.8 4.5 11 4.3 15.2 C4 19.5 7.8 21.6 11.6 19.6" />
      <path d="M19.6 12.5 C23 9.8 27.5 11 27.7 15.2 C28 19.5 24.2 21.6 20.4 19.6" />
      <path d="M14.8 15.5 C14.6 19.5 15.4 23 14 26 C13 28 10.6 28.2 10.2 26.6" />
      <path d="M17.2 15.5 C17.6 20 17.2 24.5 15.6 27.3" />
      <circle cx="14" cy="14.6" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="18" cy="14.6" r="0.7" fill="currentColor" stroke="none" />
      <path d="M16 11.8 V13.6" stroke={KUMKUM} strokeWidth={1.4} />
    </>
  ),
  // Mandap: canopy on pillars with a kalash.
  mandap: (
    <>
      <path d="M4 12.5 Q16 3.5 28 12.5Z" fill={GOLD} fillOpacity={0.3} />
      <path d="M7 12.5 V27.5 M25 12.5 V27.5 M13 12.5 V27.5 M19 12.5 V27.5" strokeWidth={1.3} />
      <path d="M3.5 28 H28.5" />
      <path d="M7 16 Q10 19.5 13 16 Q16 19.5 19 16 Q22 19.5 25 16" stroke={MARIGOLD} strokeWidth={1.4} />
      <circle cx="16" cy="5.5" r="1.4" fill={KUMKUM} stroke="none" />
    </>
  ),
  // Gift: folded saree with a bow.
  mameru: (
    <>
      <rect x="5.5" y="13" width="21" height="14" rx="1.5" />
      <path d="M5.5 18 H26.5" strokeWidth={1.2} />
      <path d="M16 13 V27" stroke={KUMKUM} />
      <path d="M16 13 C12 7 8 9.5 10.5 12 C12 13.2 14.5 13 16 13Z" fill={GOLD} fillOpacity={0.4} />
      <path d="M16 13 C20 7 24 9.5 21.5 12 C20 13.2 17.5 13 16 13Z" fill={GOLD} fillOpacity={0.4} />
      <path d="M8.5 22 H12.5 M19.5 22 H23.5" strokeWidth={1} strokeDasharray="1 1.4" />
    </>
  ),
  // Thali with katoris.
  bhojan: (
    <>
      <circle cx="16" cy="17" r="11.5" />
      <circle cx="16" cy="17" r="8.6" strokeWidth={1} />
      <circle cx="12" cy="13.8" r="2.4" fill={MARIGOLD} fillOpacity={0.6} />
      <circle cx="19.6" cy="13.4" r="2.2" fill={KUMKUM} fillOpacity={0.35} />
      <circle cx="13.6" cy="20.8" r="2.3" fill={GOLD} fillOpacity={0.4} />
      <path d="M18 19.5 C20 18.6 22.2 19.6 22 21.6 C21.8 23.4 19 23.6 18 22.2" strokeWidth={1.1} />
    </>
  ),
  // Doorway with a toran: welcome.
  aagman: (
    <>
      <path d="M7.5 28.5 V14 C7.5 8.8 11.3 5 16 5 C20.7 5 24.5 8.8 24.5 14 V28.5" />
      <path d="M4.5 28.5 H27.5" />
      <path d="M8.8 10.5 L10.6 13.4 L12.6 9.4 L14.4 12.4 L16 8.4 L17.6 12.4 L19.4 9.4 L21.4 13.4 L23.2 10.5" stroke={MARIGOLD} strokeWidth={1.3} />
      <circle cx="16" cy="20" r="1.5" fill={KUMKUM} stroke="none" />
      <path d="M12.2 28.5 V22.5 M19.8 28.5 V22.5" strokeWidth={1.1} />
    </>
  ),
  // Dhol with sticks: the welcome procession.
  samaiyu: (
    <>
      <ellipse cx="9" cy="18" rx="3.4" ry="7.2" />
      <ellipse cx="23" cy="18" rx="3.4" ry="7.2" fill={GOLD} fillOpacity={0.3} />
      <path d="M9 10.8 H23 M9 25.2 H23" />
      <path d="M10.5 11.5 L13.5 24.5 L16.5 11.5 L19.5 24.5 L22 12" stroke={KUMKUM} strokeWidth={1.1} />
      <path d="M26 6 L20.5 11 M27.5 9 L24 11.6" strokeWidth={1.3} />
    </>
  ),
  // Two joined rings with the sacred flame: hast melap.
  hastmelap: (
    <>
      <circle cx="12.5" cy="20" r="6.5" />
      <circle cx="19.5" cy="20" r="6.5" stroke={GOLD} strokeWidth={1.8} />
      <path d="M16 3.5 C18.8 7 19 9.8 16 12.2 C13 9.8 13.2 7 16 3.5Z" fill={MARIGOLD} stroke="none" />
      <path d="M16 7.4 C17 8.7 17 9.9 16 10.8 C15 9.9 15 8.7 16 7.4Z" fill="#FFF7D6" stroke="none" />
    </>
  ),
};
