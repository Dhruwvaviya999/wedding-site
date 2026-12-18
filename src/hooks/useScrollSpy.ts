import { useEffect, useState } from 'react';

/** The element for a section id: `#id`, or else the section labelled by `#id-title`. */
export function sectionEl(id: string): HTMLElement | null {
  return document.getElementById(id) ?? document.querySelector<HTMLElement>(`section[aria-labelledby="${id}-title"]`);
}

/**
 * Returns the id of the section being read: the last one whose top has passed a line 40% down the
 * screen. Measured on scroll (one rAF per frame), so a jump straight to any point is right at once.
 */
export function useScrollSpy(ids: string[]): string {
  const [active, setActive] = useState(ids[0] ?? '');
  const key = ids.join('|');

  useEffect(() => {
    const list = key.split('|');
    let raf = 0;
    const measure = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      let current = list[0] ?? '';
      for (const id of list) {
        const el = sectionEl(id);
        if (!el) continue;
        // At the very end of the page, a short last section counts as reached.
        if (atEnd || el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const schedule = () => {
      if (!raf) raf = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.cancelAnimationFrame(raf);
    };
  }, [key]);

  return active;
}

/**
 * Smooth-scrolls to a section, honouring reduced motion. There is no fixed header to clear: the only
 * offset is the page's `scroll-padding-top` (the notch inset plus a hairline of breathing room).
 */
export function scrollToSection(id: string): void {
  const el = sectionEl(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - pad);
  window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
  // Move focus for keyboard and screen-reader users without scrolling again.
  el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}
