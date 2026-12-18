import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import { wedding, type L10n, type Lang } from '../data/wedding';
import { KEYS, local } from '../lib/storage';
import { en } from './en';
import { gu } from './gu';
import { hi } from './hi';
import type { Dict } from './types';

export type { Dict, Lang };
export { LANGS } from './types';

export const dicts: Record<Lang, Dict> = { gu, hi, en };

export function isLang(v: unknown): v is Lang {
  return v === 'gu' || v === 'hi' || v === 'en';
}

const GU_DIGITS = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];

export function toGujaratiDigits(s: string): string {
  return s.replace(/[0-9]/g, (d) => GU_DIGITS[Number(d)] ?? d);
}

const AND: L10n = { gu: 'અને', hi: 'और', en: '&' };

/** Pure formatting helpers for one language. Used by the provider and by the print page. */
export function makeFormat(lang: Lang) {
  const t = dicts[lang];
  const num = (v: string | number): string => (lang === 'gu' ? toGujaratiDigits(String(v)) : String(v));
  const L = (v: L10n): string => v[lang];
  const lines = (v: Record<Lang, string[]>): string[] => v[lang];

  /** style: long = "Wednesday, 3 February 2027", card = "બુધવાર ૦૩-૦૨-૨૦૨૭", short = "૦૩-૦૨-૨૦૨૭" */
  const date = (iso: string, style: 'long' | 'card' | 'short' = 'long'): string => {
    const [y = 0, m = 1, d = 1] = iso.split('-').map(Number);
    const weekday = t.common.weekdays[new Date(Date.UTC(y, m - 1, d)).getUTCDay()];
    const numeric = num(`${String(d).padStart(2, '0')}-${String(m).padStart(2, '0')}-${y}`);
    if (style === 'short') return numeric;
    if (style === 'card' && lang !== 'en') return `${weekday} ${numeric}`;
    return `${weekday}, ${num(d)} ${t.common.months[m - 1]} ${num(y)}`;
  };

  const time = (hhmm: string): string => {
    const [h = 0, m = 0] = hhmm.split(':').map(Number);
    const h12 = ((h + 11) % 12) + 1;
    return t.common.time(h, num(h12), num(String(m).padStart(2, '0')));
  };

  const timeRange = (from: string, to: string): string => t.common.timeRange(time(from), time(to));

  const { bride, groom } = wedding.couple;
  /** "ચિ. પૂજા અને ચિ. મયુર" / "Pooja & Mayur": for messages and titles. */
  const coupleText = (): string => {
    const b = [L(bride.prefix), L(bride.name)].filter(Boolean).join(' ');
    const g = [L(groom.prefix), L(groom.name)].filter(Boolean).join(' ');
    return `${b} ${L(AND)} ${g}`;
  };
  /** "પૂજા અને મયુર" without honorifics. */
  const coupleShort = (): string => `${L(bride.name)} ${L(AND)} ${L(groom.name)}`;

  return { lang, t, L, lines, num, date, time, timeRange, coupleText, coupleShort };
}

export type Format = ReturnType<typeof makeFormat>;

interface I18nValue extends Format {
  setLang: (l: Lang) => void;
}

const I18nContext = createContext<I18nValue | null>(null);

function initialLang(): Lang {
  const fromUrl = new URLSearchParams(window.location.search).get('lang');
  if (isLang(fromUrl)) {
    // Remember a guest link's language, but not the print page's.
    if (!window.location.pathname.endsWith('/print')) local.set(KEYS.lang, fromUrl);
    return fromUrl;
  }
  const saved = local.get(KEYS.lang);
  return isLang(saved) ? saved : 'gu';
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void | Promise<void>) => { finished: Promise<void> };
};

const FALLBACK_FADE_MS = 480;

/**
 * Re-renders in the new language behind a soft crossfade of the whole page.
 * Uses the View Transitions API where available, else a short CSS fade on <body>
 * (see `html.lang-fade` in index.css). Skipped when the guest prefers reduced motion.
 */
function switchWithAnimation(update: () => void) {
  const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if (reduce) {
    update();
    return;
  }
  const doc = document as ViewTransitionDocument;
  if (typeof doc.startViewTransition === 'function') {
    try {
      doc.startViewTransition(() => {
        // The DOM must change synchronously inside the callback for the snapshot to be taken.
        flushSync(update);
      });
      return;
    } catch {
      /* fall through to the CSS fade */
    }
  }
  const root = document.documentElement;
  root.classList.remove('lang-fade');
  void root.offsetWidth; // restart the animation if it is already running
  update();
  root.classList.add('lang-fade');
  window.setTimeout(() => root.classList.remove('lang-fade'), FALLBACK_FADE_MS + 50);
}

export function I18nProvider({ children, forced }: { children: ReactNode; forced?: Lang }) {
  const [lang, setLangState] = useState<Lang>(() => forced ?? initialLang());
  const langRef = useRef(lang);

  const setLang = useCallback((l: Lang) => {
    if (l !== langRef.current) switchWithAnimation(() => setLangState(l));
    langRef.current = l;
    local.set(KEYS.lang, l);
    // Keep a ?lang= in the address bar in step, so a refresh does not undo the choice.
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has('lang')) {
        url.searchParams.set('lang', l);
        window.history.replaceState(window.history.state, '', url);
      }
    } catch {
      /* ignore */
    }
  }, []);

  const value = useMemo<I18nValue>(() => ({ ...makeFormat(lang), setLang }), [lang, setLang]);

  useEffect(() => {
    if (forced) return; // A nested, fixed-language provider (print page) leaves the document alone.
    const root = document.documentElement;
    root.lang = lang;
    root.dataset.lang = lang;
    document.title = value.t.meta.title(value.coupleShort());
  }, [lang, value, forced]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nValue {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error('useI18n must be used inside <I18nProvider>');
  return ctx;
}
