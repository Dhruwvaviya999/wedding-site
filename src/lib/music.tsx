import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { wedding } from '../data/wedding';
import { asset, fileExists } from './asset';
import { KEYS, local } from './storage';

/** Target loudness after the fade-in (0 to 1). */
const TARGET_VOLUME = 0.4;
const FADE_IN_MS = 2200;
const FADE_OUT_MS = 500;

interface MusicValue {
  /** null while checking that the file exists. */
  available: boolean | null;
  playing: boolean;
  /** Call from the "Open invitation" tap. Respects a saved "muted" choice. */
  start: () => void;
  /** The music button. */
  toggle: () => void;
}

const MusicContext = createContext<MusicValue | null>(null);

type WebkitWindow = Window & { webkitAudioContext?: typeof AudioContext };

export function MusicProvider({ children }: { children: ReactNode }) {
  const src = asset(wedding.music.src);
  const [available, setAvailable] = useState<boolean | null>(null);
  const [playing, setPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ctxRef = useRef<AudioContext | null>(null);
  const gainRef = useRef<GainNode | null>(null);
  const rafRef = useRef(0);
  const timerRef = useRef(0);
  const wantPlayingRef = useRef(false);
  const resumeOnVisibleRef = useRef(false);

  // Check once that the track exists (a missing file must not break anything).
  useEffect(() => {
    let alive = true;
    void fileExists(src, 'audio').then((ok) => {
      if (alive) setAvailable(ok);
    });
    return () => {
      alive = false;
    };
  }, [src]);

  const ensureAudio = useCallback((): HTMLAudioElement => {
    if (audioRef.current) return audioRef.current;
    const a = new Audio();
    a.src = src;
    a.loop = true;
    a.preload = 'auto';
    a.setAttribute('playsinline', '');
    a.addEventListener('error', () => {
      setAvailable(false);
      setPlaying(false);
    });
    a.addEventListener('playing', () => setPlaying(true));
    a.addEventListener('pause', () => setPlaying(false));
    // Route through Web Audio so the fade works on iOS too (element.volume is read-only there).
    try {
      const AC = window.AudioContext ?? (window as WebkitWindow).webkitAudioContext;
      if (AC) {
        const ctx = new AC();
        const node = ctx.createMediaElementSource(a);
        const gain = ctx.createGain();
        gain.gain.value = 0;
        node.connect(gain).connect(ctx.destination);
        ctxRef.current = ctx;
        gainRef.current = gain;
      }
    } catch {
      ctxRef.current = null;
      gainRef.current = null;
    }
    audioRef.current = a;
    return a;
  }, [src]);

  const fadeTo = useCallback((to: number, ms: number, then?: () => void) => {
    const a = audioRef.current;
    if (!a) return;
    window.cancelAnimationFrame(rafRef.current);
    window.clearTimeout(timerRef.current);
    const ctx = ctxRef.current;
    const gain = gainRef.current;
    if (ctx && gain) {
      const now = ctx.currentTime;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(to, now + ms / 1000);
      if (then) timerRef.current = window.setTimeout(then, ms);
      return;
    }
    const from = a.volume;
    const t0 = performance.now();
    const step = (t: number) => {
      const k = Math.min(1, (t - t0) / ms);
      a.volume = Math.max(0, Math.min(1, from + (to - from) * k));
      if (k < 1) rafRef.current = window.requestAnimationFrame(step);
      else then?.();
    };
    rafRef.current = window.requestAnimationFrame(step);
  }, []);

  const play = useCallback(() => {
    if (available === false) return;
    const a = ensureAudio();
    wantPlayingRef.current = true;
    // Both calls must happen synchronously inside the tap for mobile browsers.
    void ctxRef.current?.resume().catch(() => undefined);
    if (!gainRef.current && a.paused) a.volume = 0;
    const p = a.play();
    if (p) {
      p.then(() => fadeTo(TARGET_VOLUME, FADE_IN_MS)).catch(() => {
        wantPlayingRef.current = false;
        setPlaying(false);
      });
    } else {
      fadeTo(TARGET_VOLUME, FADE_IN_MS);
    }
  }, [available, ensureAudio, fadeTo]);

  const pause = useCallback(() => {
    wantPlayingRef.current = false;
    const a = audioRef.current;
    if (!a) return;
    fadeTo(0, FADE_OUT_MS, () => a.pause());
  }, [fadeTo]);

  const start = useCallback(() => {
    if (local.get(KEYS.muted) === '1') return;
    play();
  }, [play]);

  const toggle = useCallback(() => {
    if (wantPlayingRef.current) {
      local.set(KEYS.muted, '1');
      pause();
    } else {
      local.set(KEYS.muted, '0');
      play();
    }
  }, [pause, play]);

  // Pause while the tab is hidden; resume when the guest comes back.
  useEffect(() => {
    const onVisibility = () => {
      const a = audioRef.current;
      if (!a) return;
      if (document.hidden) {
        if (wantPlayingRef.current) {
          resumeOnVisibleRef.current = true;
          a.pause();
        }
      } else if (resumeOnVisibleRef.current) {
        resumeOnVisibleRef.current = false;
        void ctxRef.current?.resume().catch(() => undefined);
        void a.play().catch(() => {
          wantPlayingRef.current = false;
        });
      }
    };
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  useEffect(
    () => () => {
      window.cancelAnimationFrame(rafRef.current);
      window.clearTimeout(timerRef.current);
      audioRef.current?.pause();
      void ctxRef.current?.close().catch(() => undefined);
    },
    [],
  );

  const value = useMemo(() => ({ available, playing, start, toggle }), [available, playing, start, toggle]);
  return <MusicContext.Provider value={value}>{children}</MusicContext.Provider>;
}

export function useMusic(): MusicValue {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used inside <MusicProvider>');
  return ctx;
}
