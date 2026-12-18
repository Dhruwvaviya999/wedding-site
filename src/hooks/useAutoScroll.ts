import { useEffect } from 'react';
import { sectionEl } from './useScrollSpy';

/** How long the first screen stays still before the tour begins (the veil lifts in this time too). */
const START_DELAY_MS = 3000;
/** Reading speed: how many CSS pixels pass per second while scrolling. */
const SPEED_PX_PER_S = 65;
/** Pause when a new section's heading arrives at the top of the screen. */
const SECTION_PAUSE_MS = 2500;
/** After the guest's last touch, wheel or key, wait this long before scrolling on from where they are. */
const RESUME_AFTER_IDLE_MS = 2500;

/** Anything the guest does with the page hands control to them. */
const INTERACTIONS = ['wheel', 'touchstart', 'touchmove', 'pointerdown', 'mousedown', 'keydown'] as const;

/**
 * Walks the guest down the page on its own, slowly and section by section, through every section
 * and on to the very end of the page. Any touch, wheel, key or click pauses the tour at once and the page
 * follows the finger normally; a few seconds after the guest stops, the tour continues from
 * wherever they are. Once the end of the page has been reached (by the tour or by the guest), it is
 * over for good. Runs only on a fresh arrival at the top, and never for guests who prefer
 * reduced motion.
 */
export function useAutoScroll(ids: readonly string[]) {
  const key = ids.join('|');

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.scrollY > 8) return;
    const list = key.split('|');
    // Targets 1..n-1 are the section tops; target n is the very end of the page.
    const stopAt = list.length;
    if (stopAt < 2) return;

    type Phase = 'waiting' | 'scrolling' | 'guest' | 'done';
    let phase: Phase = 'waiting';
    let raf = 0;
    let timer = 0;
    let lastT = 0;
    let y = window.scrollY;
    let nextIndex = 1; // the next section whose top we are heading for
    let selfScroll = false; // true while our own scrollTo is firing scroll events

    const pad = () => parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const topOf = (id: string) => {
      const el = sectionEl(id);
      return el ? el.getBoundingClientRect().top + window.scrollY - pad() : null;
    };
    const pageEnd = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const targetAt = (i: number) => (i >= stopAt ? pageEnd() : topOf(list[i] ?? ''));
    const clearTimers = () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      raf = 0;
      timer = 0;
    };

    const finish = () => {
      phase = 'done';
      clearTimers();
      for (const ev of INTERACTIONS) window.removeEventListener(ev, onGuest, true);
      window.removeEventListener('scroll', onScroll);
      document.removeEventListener('visibilitychange', onVisibility);
    };

    const step = (t: number) => {
      if (phase !== 'scrolling') return;
      const dt = lastT ? Math.min(0.05, (t - lastT) / 1000) : 0;
      lastT = t;

      const target = targetAt(nextIndex);
      if (target === null) {
        finish();
        return;
      }
      y = Math.min(y + SPEED_PX_PER_S * dt, target);
      selfScroll = true;
      window.scrollTo({ top: y, behavior: 'instant' });

      if (y >= target - 0.5) {
        // A new section has arrived: let it be read, then move on (or finish on the last one).
        if (nextIndex >= stopAt) {
          finish();
          return;
        }
        nextIndex += 1;
        lastT = 0;
        timer = window.setTimeout(() => {
          if (phase === 'scrolling') raf = window.requestAnimationFrame(step);
        }, SECTION_PAUSE_MS);
        return;
      }
      raf = window.requestAnimationFrame(step);
    };

    /** Start (or continue) scrolling from the current position towards the next section below it. */
    const go = () => {
      y = window.scrollY;
      if (y >= pageEnd() - 1) {
        finish();
        return;
      }
      nextIndex = 1;
      for (let i = 1; i <= stopAt; i += 1) {
        const top = targetAt(i);
        nextIndex = i;
        if (top !== null && top > y + 1) break;
      }
      phase = 'scrolling';
      lastT = 0;
      raf = window.requestAnimationFrame(step);
    };

    /** The guest is using the page: stop, and plan to continue once they have been still for a while. */
    const onGuest = () => {
      if (phase === 'done') return;
      phase = 'guest';
      clearTimers();
      timer = window.setTimeout(() => {
        if (phase !== 'guest') return;
        if (document.hidden) {
          onGuest(); // not looking: check again later
          return;
        }
        go();
      }, RESUME_AFTER_IDLE_MS);
    };
    // Finger-flick momentum keeps the page moving after the touch ends: count that as activity too.
    const onScroll = () => {
      if (selfScroll) {
        selfScroll = false;
        return;
      }
      if (phase === 'guest') onGuest();
    };
    const onVisibility = () => {
      if (document.hidden) onGuest();
    };

    for (const ev of INTERACTIONS) window.addEventListener(ev, onGuest, { capture: true, passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    timer = window.setTimeout(() => {
      if (phase === 'waiting') go();
    }, START_DELAY_MS);

    return finish;
  }, [key]);
}
