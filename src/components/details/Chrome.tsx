import { useCallback, useEffect, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type RefObject } from 'react';
import { ArrowLeft, Download, Share2, X } from 'lucide-react';
import { AnimatePresence, m, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { Link } from 'react-router-dom';
import { GarlandCorner, GoldRule, Monogram } from '../../assets/svg/botanicals';
import { wedding } from '../../data/wedding';
import { scrollToSection } from '../../hooks/useScrollSpy';
import { usePdfLink } from '../../hooks/usePdfLink';
import { useI18n } from '../../i18n';
import type { SectionId } from '../../i18n/types';
import { usePageTransition } from '../Curtain';
import { LanguageSwitch } from '../LanguageSwitch';
import { MusicToggle } from '../MusicToggle';

/* ------------------------------------------------------------------ */
/*  Language chip at the top of the page                              */
/* ------------------------------------------------------------------ */

/** The `ગુ | हि | EN` chip, sitting at the top-right corner of the page. It scrolls away with the hero. */
export function PageLanguageChip() {
  return (
    <div className="page-lang no-print">
      <LanguageSwitch />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Floating discs: music + menu                                      */
/* ------------------------------------------------------------------ */

/**
 * True while the reader is scrolling down (past the first screen). Scrolling up, or a short pause,
 * sets it back to false.
 */
function useQuietOnScroll(idleMs = 1100): boolean {
  const [quiet, setQuiet] = useState(false);
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    let idle = 0;
    let current = false;
    const set = (v: boolean) => {
      if (v !== current) {
        current = v;
        setQuiet(v);
      }
    };
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        const dy = y - last;
        if (Math.abs(dy) < 6) return;
        last = y;
        set(dy > 0 && y > window.innerHeight * 0.5);
        window.clearTimeout(idle);
        idle = window.setTimeout(() => set(false), idleMs);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.cancelAnimationFrame(raf);
      window.clearTimeout(idle);
    };
  }, [idleMs]);
  return quiet;
}

/** Bespoke "menu" glyph: two strokes of different length and a small gold bead. */
function MenuGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" strokeLinecap="round">
      <path d="M5.5 8.5h13" stroke="currentColor" strokeWidth={1.6} />
      <path d="M5.5 13h8.5" stroke="currentColor" strokeWidth={1.6} />
      <path d="M17.6 11.4l1.6 1.6-1.6 1.6-1.6-1.6z" fill="#C29A45" />
      <path d="M5.5 17.5h13" stroke="currentColor" strokeWidth={1.6} />
    </svg>
  );
}

/**
 * The reading-progress ring around the menu disc, drawn as two half rings that rotate into view
 * (transform only, no stroke animation).
 */
function ProgressRing({ progress }: { progress: MotionValue<number> }) {
  // The arc's coloured half starts at 10:30-4:30; +45deg puts it on the right half (12-6).
  // Right window: sweep from fully hidden (-135deg) to fully shown (45deg); then the left window.
  const right = useTransform(progress, [0, 0.5], [-135, 45], { clamp: true });
  const left = useTransform(progress, [0.5, 1], [45, 225], { clamp: true });
  const shown = useTransform(progress, [0, 0.015], [0, 1], { clamp: true });
  return (
    <m.span aria-hidden="true" className="orn-progress" style={{ opacity: shown }}>
      <span className="orn-progress-half orn-progress-r">
        <m.span className="orn-progress-arc" style={{ rotate: right }} />
      </span>
      <span className="orn-progress-half orn-progress-l">
        <m.span className="orn-progress-arc" style={{ rotate: left }} />
      </span>
    </m.span>
  );
}

/** Bottom-right pair of ivory discs: the music toggle and the menu. Quietens while scrolling down. */
export function FloatingControls({
  onMenu,
  menuOpen,
  menuRef,
}: {
  onMenu: () => void;
  menuOpen: boolean;
  menuRef: RefObject<HTMLButtonElement | null>;
}) {
  const { t } = useI18n();
  const quiet = useQuietOnScroll();
  const { scrollYProgress } = useScroll();

  return (
    <div className="orn-cluster no-print" data-quiet={quiet || undefined} data-hidden={menuOpen || undefined}>
      <MusicToggle floating={false} />
      <span aria-hidden="true" className="orn-thread" />
      <button
        ref={menuRef}
        type="button"
        onClick={onMenu}
        aria-haspopup="dialog"
        aria-expanded={menuOpen}
        aria-label={t.nav.menu}
        title={t.nav.menu}
        className="orn-disc orn-disc-lg"
      >
        <ProgressRing progress={scrollYProgress} />
        <MenuGlyph />
      </button>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Desktop: a thread of small beads on the right edge                */
/* ------------------------------------------------------------------ */

/** True once the first screen (the hero) has been scrolled past. */
function usePastFold(): boolean {
  const [past, setPast] = useState(false);
  useEffect(() => {
    let raf = 0;
    const check = () => {
      raf = 0;
      setPast(window.scrollY > window.innerHeight * 0.6);
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(check);
    };
    check();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(raf);
    };
  }, []);
  return past;
}

/**
 * Large screens only: one bead per section on a fine gold thread, the current one in wine.
 * Names appear on hover / focus. It stays away while the hero fills the screen.
 */
export function SectionRail({ sections, active, hidden: forceHidden }: { sections: SectionId[]; active: string; hidden: boolean }) {
  const { t } = useI18n();
  const past = usePastFold();
  const hidden = forceHidden || !past;
  return (
    <nav aria-label={t.nav.jumpTo} aria-hidden={hidden || undefined} className="sec-rail no-print" data-hidden={hidden || undefined}>
      <span aria-hidden="true" className="sec-rail-thread" />
      <ul>
        {sections.map((id) => (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(id);
              }}
              aria-current={active === id ? 'true' : undefined}
              tabIndex={hidden ? -1 : undefined}
              className="sec-rail-link"
            >
              <span className="sec-rail-label font-ui">{t.nav.sections[id]}</span>
              <span aria-hidden="true" className="sec-rail-bead" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Full-screen menu                                                  */
/* ------------------------------------------------------------------ */

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
const EASE = [0.22, 0.8, 0.24, 1] as const;

/** Locks page scroll while mounted, keeping the scrollbar's width so nothing shifts. */
function useScrollLock(on: boolean) {
  useEffect(() => {
    if (!on) return;
    const html = document.documentElement;
    const gap = window.innerWidth - html.clientWidth;
    const prev = { overflow: html.style.overflow, paddingRight: html.style.paddingRight };
    html.style.overflow = 'hidden';
    if (gap > 0) html.style.paddingRight = `${gap}px`;
    return () => {
      html.style.overflow = prev.overflow;
      html.style.paddingRight = prev.paddingRight;
    };
  }, [on]);
}

/** Ivory full-screen menu: the monogram, every section in large type, and a quiet row of actions. */
export function MenuOverlay({
  open,
  onClose,
  sections,
  active,
  onShare,
  returnFocusRef,
}: {
  open: boolean;
  onClose: () => void;
  sections: SectionId[];
  active: string;
  onShare: () => void;
  returnFocusRef: RefObject<HTMLButtonElement | null>;
}) {
  const { t, lang } = useI18n();
  const go = usePageTransition();
  const pdf = usePdfLink(lang);
  const reduce = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  // Where focus goes after closing: back to the menu disc, unless a section took it.
  const picked = useRef(false);
  const { bride, groom } = wedding.couple;
  const en = lang === 'en';

  useScrollLock(open);

  useEffect(() => {
    if (!open) return;
    picked.current = false;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    document.addEventListener('keydown', onKey);
    const ret = returnFocusRef.current;
    return () => {
      document.removeEventListener('keydown', onKey);
      if (!picked.current) ret?.focus({ preventScroll: true });
    };
  }, [open, onClose, returnFocusRef]);

  const trap = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'Tab' || !dialogRef.current) return;
    const items = Array.from(dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => el.offsetParent !== null || el === document.activeElement);
    const first = items[0];
    const last = items[items.length - 1];
    if (!first || !last) return;
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }, []);

  const pick = (id: SectionId) => {
    picked.current = true;
    onClose();
    // The scroll lock lifts on this commit; start the glide while the veil fades.
    window.setTimeout(() => scrollToSection(id), 40);
  };

  // Staggered rise: transform + opacity only.
  const item = (i: number) =>
    reduce
      ? { initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: 0.2 } }
      : {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.55, ease: EASE, delay: 0.12 + i * 0.045 },
        };

  const quietLink =
    'inline-flex min-h-11 items-center gap-2 rounded-full px-3 font-ui text-[0.95rem] text-forest/85 transition-colors hover:text-rosewine';

  return (
    <AnimatePresence>
      {open && (
        <m.div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.menu}
          onKeyDown={trap}
          className="menu-overlay wash-a no-print"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          transition={{ duration: 0.38, ease: EASE }}
        >
          {/* Same spot as the menu disc, so the disc seems to turn into a close button. */}
          <m.span
            className="menu-close"
            initial={reduce ? { opacity: 0 } : { opacity: 0, rotate: -90, scale: 0.7 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, rotate: 0, scale: 1 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.08 }}
          >
            <button ref={closeRef} type="button" onClick={onClose} aria-label={t.common.close} title={t.common.close} className="orn-disc orn-disc-lg">
              <X aria-hidden="true" className="size-5" strokeWidth={1.6} />
            </button>
          </m.span>

          <GarlandCorner side="left" strands={3} className="menu-garland absolute left-0 top-0" />
          <GarlandCorner side="right" strands={2} className="menu-garland menu-garland-r absolute right-0 top-0" />

          <div className="menu-body">
            <m.div {...item(0)} aria-hidden="true" className="flex flex-col items-center">
              <Monogram first={bride.name.en[0] ?? 'P'} second={groom.name.en[0] ?? 'M'} className="menu-mono" />
              <p lang="en" className="caps-spaced mt-1 pl-[0.22em] font-latin text-[0.9rem] font-semibold text-rosewine">
                {bride.name.en} <span className="text-gold-deep">&amp;</span> {groom.name.en}
              </p>
              <GoldRule className="mt-2" />
            </m.div>

            <nav aria-label={t.nav.jumpTo} className="mt-[clamp(12px,2.4vh,28px)] w-full">
              <ul className="flex flex-col items-center">
                {sections.map((id, i) => {
                  const on = active === id;
                  return (
                    <m.li key={id} {...item(i + 1)}>
                      <a
                        href={`#${id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          pick(id);
                        }}
                        aria-current={on ? 'true' : undefined}
                        className={`menu-link font-display ${en ? 'menu-link-en' : ''}`}
                        data-on={on || undefined}
                      >
                        <span aria-hidden="true" className="menu-mark menu-mark-l" />
                        <span className="menu-text">{t.nav.sections[id]}</span>
                        <span aria-hidden="true" className="menu-mark menu-mark-r" />
                      </a>
                    </m.li>
                  );
                })}
              </ul>
            </nav>

            <m.div {...item(sections.length + 1)} className="mt-[clamp(14px,2.6vh,32px)] flex w-full flex-col items-center">
              <span aria-hidden="true" className="h-px w-24 bg-gradient-to-r from-gold/0 via-gold/70 to-gold/0" />
              <LanguageSwitch className="mt-[clamp(14px,2.4vh,22px)]" />
              <div className="mt-3 flex flex-wrap items-center justify-center gap-x-1 gap-y-0">
                <button type="button" onClick={onShare} className={quietLink}>
                  <Share2 aria-hidden="true" className="size-4 text-gold-deep" strokeWidth={1.6} />
                  {t.footer.share}
                </button>
                {pdf.isFile ? (
                  <a href={pdf.href} download={pdf.filename} className={quietLink}>
                    <Download aria-hidden="true" className="size-4 text-gold-deep" strokeWidth={1.6} />
                    {t.footer.downloadPdf}
                  </a>
                ) : (
                  <Link to={pdf.to} onClick={onClose} className={quietLink}>
                    <Download aria-hidden="true" className="size-4 text-gold-deep" strokeWidth={1.6} />
                    {t.footer.downloadPdf}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    picked.current = true;
                    onClose();
                    go('/');
                  }}
                  className={quietLink}
                >
                  <ArrowLeft aria-hidden="true" className="size-4 text-gold-deep" strokeWidth={1.6} />
                  {t.nav.toCard}
                </button>
              </div>
            </m.div>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}
