import { LANGS, useI18n, type Lang } from '../i18n';

const LABELS: Record<Lang, string> = { gu: 'ગુ', hi: 'हि', en: 'EN' };
const NAMES: Record<Lang, string> = { gu: 'ગુજરાતી', hi: 'हिन्दी', en: 'English' };

/**
 * The always-visible `ગુ | हि | EN` chip.
 * `tone="light"` (default) is an ivory chip with a fine gold ring for the watercolour pages;
 * `tone="dark"` is for the rare dark ground (wine / velvet headers).
 */
export function LanguageSwitch({ tone = 'light', className = '' }: { tone?: 'dark' | 'light'; className?: string }) {
  const { lang, setLang } = useI18n();
  const dark = tone === 'dark';
  return (
    <div
      role="group"
      aria-label="Language / ભાષા / भाषा"
      // System font on purpose: "हि" or "ગુ" alone would otherwise download a whole 60-70 KB web font.
      style={{ fontFamily: 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif' }}
      className={`inline-flex items-center rounded-full p-1 ${
        dark
          ? 'bg-wine/85 ring-1 ring-gold-soft/45 shadow-[0_6px_18px_-8px_rgba(0,0,0,.6)]'
          : 'bg-ivory/90 ring-1 ring-gold/55 shadow-[0_8px_22px_-14px_rgba(31,74,61,.45)]'
      } ${className}`}
    >
      {LANGS.map((l, i) => {
        const active = l === lang;
        return (
          <span key={l} className="flex items-center">
            {i > 0 && <span aria-hidden="true" className={`mx-0.5 h-4 w-px ${dark ? 'bg-gold-soft/35' : 'bg-gold/35'}`} />}
            <button
              type="button"
              lang={l}
              aria-pressed={active}
              aria-label={NAMES[l]}
              title={NAMES[l]}
              onClick={() => setLang(l)}
              // h-9 inside a p-1 chip; the ::after extends the hit area to 44px tall.
              className={`relative grid h-9 min-w-11 place-items-center rounded-full px-2.5 text-[15px] font-semibold leading-none transition-colors duration-300 [font-family:inherit] after:absolute after:inset-x-0 after:-inset-y-1 after:content-[''] ${
                active
                  ? dark
                    ? 'bg-gold-soft text-wine'
                    : 'bg-rosewine text-ivory'
                  : dark
                    ? 'text-cream/85 hover:text-gold-soft'
                    : 'text-rosewine/75 hover:text-rosewine'
              }`}
            >
              {LABELS[l]}
            </button>
          </span>
        );
      })}
    </div>
  );
}
