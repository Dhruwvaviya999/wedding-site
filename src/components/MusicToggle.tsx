import { VolumeX } from 'lucide-react';
import { useI18n } from '../i18n';
import { useMusic } from '../lib/music';

/**
 * Play / pause button: an ivory disc with a fine gold ring. Shows a disabled state when the track is missing.
 * `floating` (default) pins it to the bottom-right corner; pass `floating={false}` to place it inside
 * another layout (the details page groups it with the menu disc).
 */
export function MusicToggle({ floating = true, className = '' }: { floating?: boolean; className?: string }) {
  const { available, playing, toggle } = useMusic();
  const { t } = useI18n();
  const disabled = available === false;
  const label = disabled ? t.music.unavailable : playing ? t.music.pause : t.music.play;

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={disabled}
      aria-pressed={playing}
      aria-label={label}
      title={label}
      className={`orn-disc no-print ${floating ? 'orn-float' : ''} ${className}`}
    >
      {playing ? (
        <span aria-hidden="true" className="flex h-5 items-end gap-[3px]">
          {[0, 1, 2, 3].map((i) => (
            <span
              key={i}
              className="w-[3px] origin-bottom rounded-full bg-rosewine"
              style={{ height: '100%', animation: `bar ${0.9 + i * 0.17}s ease-in-out ${i * 0.12}s infinite` }}
            />
          ))}
        </span>
      ) : disabled ? (
        <VolumeX aria-hidden="true" className="size-5 text-forest/70" />
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth={1.7} strokeLinecap="round">
          {/* a small bansuri with sound waves */}
          <path d="M3 15.5 L15.5 9" strokeWidth={2.6} />
          <circle cx="9" cy="12.6" r=".5" fill="currentColor" />
          <circle cx="11.5" cy="11.4" r=".5" fill="currentColor" />
          <path d="M18 6.5 C19.5 7.5 20 9 19.6 10.6 M20 4 C22.4 5.8 23 8.8 22 11.4" stroke="#C29A45" />
        </svg>
      )}
    </button>
  );
}
