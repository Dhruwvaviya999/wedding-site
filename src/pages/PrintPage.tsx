import { useEffect, useState } from 'react';
import { Printer } from 'lucide-react';
import QRCode from 'qrcode';
import { Link, useSearchParams } from 'react-router-dom';
import { ClosingPage, type QrSet } from '../components/print/ClosingPage';
import { CoverPage } from '../components/print/CoverPage';
import { DayPage } from '../components/print/DayPage';
import { InvitePage } from '../components/print/InvitePage';
import { OgImage } from '../components/print/OgImage';
import { mapsLink, wedding, type Lang } from '../data/wedding';
import { I18nProvider, LANGS, isLang, useI18n } from '../i18n';
import { siteRoot } from '../lib/asset';

/**
 * Route "/print?lang=gu|hi|en": the square pages (210 × 210 mm) for the PDF.
 *   default            five pages: cover, invitation, day 1, day 2, closing (guests invited to both days)
 *   &days=wedding      four pages: the day 1 programme is left out (guests invited to the wedding only)
 * `npm run build:pdf` prints these with Playwright into docs/; Ctrl+P / "Save as PDF" gives the same result.
 * "/print?og=1" renders the 1200 × 630 share image instead.
 */
export default function PrintPage() {
  const [params] = useSearchParams();
  const q = params.get('lang');
  const lang: Lang = isLang(q) ? q : 'gu';
  const og = params.get('og') === '1';
  const weddingOnly = params.get('days') === 'wedding';
  return (
    <I18nProvider forced={lang} key={`${lang}-${weddingOnly ? 'wedding' : 'all'}`}>
      <div lang={lang} className={og ? '' : 'pp-root'}>
        {og ? <OgImage /> : <PrintDocument weddingOnly={weddingOnly} />}
      </div>
    </I18nProvider>
  );
}

const QR_OPTS = { type: 'svg' as const, margin: 0, errorCorrectionLevel: 'M' as const, color: { dark: '#1F4A3D', light: '#FFFDF8' } };

const LANG_LABEL: Record<Lang, string> = { gu: 'ગુજરાતી', hi: 'हिन्दी', en: 'English' };

function PrintDocument({ weddingOnly }: { weddingOnly: boolean }) {
  const { t, lang, coupleShort } = useI18n();
  const variant = weddingOnly ? '&days=wedding' : '';
  const [qr, setQr] = useState<QrSet | null>(null);
  const [fonts, setFonts] = useState(false);

  const siteLink = `${siteRoot(wedding.siteUrl)}/${lang === 'gu' ? '' : `?lang=${lang}`}`;

  useEffect(() => {
    let alive = true;
    void Promise.all([QRCode.toString(siteLink, QR_OPTS), QRCode.toString(mapsLink(wedding.venues.hall), QR_OPTS)]).then(([site, map]) => {
      if (alive) setQr({ site, map });
    });
    void document.fonts.ready.then(() => alive && setFonts(true));
    return () => {
      alive = false;
    };
  }, [siteLink]);

  useEffect(() => {
    const prev = document.title;
    document.title = `${t.meta.title(coupleShort())}`;
    return () => {
      document.title = prev;
    };
  }, [t, coupleShort]);

  const [day1, day2] = wedding.days;

  return (
    <div id="print-doc" data-ready={qr && fonts ? 'true' : 'false'}>
      <div className="no-print sticky top-0 z-10 flex flex-wrap items-center justify-center gap-3 border-b border-gold/40 bg-ivory/95 px-4 py-3 text-rosewine shadow-[0_8px_24px_-18px_rgba(70,58,36,0.6)] backdrop-blur">
        <button type="button" onClick={() => window.print()} className="btn-gold min-h-10 py-1.5 text-sm">
          <Printer aria-hidden="true" className="size-4" />
          {t.print.savePdf}
        </button>
        <nav className="flex gap-1 font-ui text-sm" aria-label="Language">
          {LANGS.map((l) => (
            <Link
              key={l}
              to={`/print?lang=${l}${variant}`}
              lang={l}
              aria-current={l === lang ? 'page' : undefined}
              className={`rounded-full px-3 py-1.5 transition-colors ${
                l === lang ? 'bg-rosewine text-ivory' : 'text-forest hover:bg-sage-soft hover:text-rosewine'
              }`}
            >
              {LANG_LABEL[l]}
            </Link>
          ))}
        </nav>
      </div>

      <CoverPage />
      <InvitePage />
      {!weddingOnly && day1 && <DayPage day={day1} index={0} label="3" wash="c" />}
      {day2 && <DayPage day={day2} index={1} label={weddingOnly ? '3' : '4'} wash="b" showDayNo={!weddingOnly} />}
      <ClosingPage qr={qr} label={weddingOnly ? '4' : '5'} />
    </div>
  );
}
