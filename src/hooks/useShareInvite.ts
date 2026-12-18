import { useCallback } from 'react';
import { wedding } from '../data/wedding';
import { useI18n } from '../i18n';
import { siteRoot } from '../lib/asset';
import { shareInvite } from '../lib/share';

/** Shares the invitation (Web Share API, else WhatsApp) with a message in the active language. */
export function useShareInvite(): () => void {
  const { t, L, lang, date, coupleText } = useI18n();
  return useCallback(() => {
    const root = siteRoot(wedding.siteUrl);
    // Never pass on a personal ?guest= link; keep the language if it is not the default.
    const url = lang === 'gu' ? `${root}/` : `${root}/?lang=${lang}`;
    const hall = wedding.venues.hall;
    void shareInvite({
      title: t.meta.title(coupleText()),
      text: t.footer.shareText(coupleText(), date(wedding.weddingDate, 'card'), `${L(hall.name)}, ${L(hall.short)}`),
      url,
    });
  }, [t, L, lang, date, coupleText]);
}
