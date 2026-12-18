import { Fragment, useEffect, useState } from 'react';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return {
    days: Math.floor(s / 86400),
    hours: Math.floor((s % 86400) / 3600),
    minutes: Math.floor((s % 3600) / 60),
    seconds: s % 60,
  };
}

/**
 * Live countdown to the Hast Melap: four quiet numerals between two gold hairlines.
 * Becomes a welcome on the day and a thank-you afterwards.
 */
export function Countdown({ className = '' }: { className?: string }) {
  const { t, num, lang } = useI18n();
  const target = new Date(wedding.countdownTarget).getTime();
  const ends = new Date(wedding.celebrationEnds).getTime();
  const [now, setNow] = useState(() => Date.now());
  const en = lang === 'en';

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (now >= ends) {
    return (
      <div className={`mx-auto max-w-md text-center ${className}`} role="status">
        <p className={`text-rosewine ${en ? 'font-latin text-[1.6rem] font-medium leading-[1.35]' : 'font-display text-[clamp(1.4rem,5vw,1.8rem)] leading-[1.7]'}`}>
          {t.hero.thankYouTitle}
        </p>
        <p className={`mt-2 text-ink/75 ${en ? 'font-latin text-[1.15rem] italic leading-[1.5]' : 'font-body leading-[1.8]'}`}>{t.hero.thankYouText}</p>
      </div>
    );
  }
  if (now >= target) {
    return (
      <p
        className={`text-center text-rosewine ${en ? 'font-latin text-[1.6rem] font-medium leading-[1.35]' : 'font-display text-[clamp(1.4rem,5vw,1.8rem)] leading-[1.7]'} ${className}`}
        role="status"
      >
        {t.hero.todayTitle}
      </p>
    );
  }

  const p = parts(target - now);
  const units: [number, string][] = [
    [p.days, t.hero.days],
    [p.hours, t.hero.hours],
    [p.minutes, t.hero.minutes],
    [p.seconds, t.hero.seconds],
  ];
  const label = `${t.hero.countdownTitle}: ${units.map(([v, l]) => `${num(v)} ${l}`).join(', ')}`;

  return (
    <div className={`mx-auto w-full max-w-[24rem] text-center ${className}`}>
      <p className={`text-rosewine ${en ? 'font-latin text-[1.2rem] italic leading-[1.4]' : 'font-display text-[1.02rem] leading-[1.7]'}`}>
        {t.hero.countdownTitle}
      </p>
      <span aria-hidden="true" className="mt-3 block h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      {/* role=timer is not announced on every tick; the label gives screen readers the whole value. */}
      <div role="timer" aria-label={label} className="flex items-start justify-center py-3">
        {units.map(([value, unit], i) => (
          <Fragment key={unit}>
            {i > 0 && <span aria-hidden="true" className="mt-[1.15rem] block size-1 shrink-0 rotate-45 bg-gold/80 sm:mt-[1.3rem]" />}
            <div aria-hidden="true" className="flex min-w-0 flex-1 flex-col items-center">
              <span
                className={`tick-num text-forest ${
                  lang === 'gu'
                    ? 'font-display text-[clamp(1.75rem,7.6vw,2.3rem)] leading-[1.45]'
                    : 'font-latin text-[clamp(2rem,8.6vw,2.6rem)] font-medium leading-[1.25]'
                }`}
              >
                {num(String(value).padStart(2, '0'))}
              </span>
              <span className={`text-rosewine/85 ${en ? 'caps-spaced font-ui text-[10px]' : 'font-ui text-[12px]'}`}>{unit}</span>
            </div>
          </Fragment>
        ))}
      </div>
      <span aria-hidden="true" className="block h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
    </div>
  );
}
