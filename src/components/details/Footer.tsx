import { ArrowLeft, Download, Share2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { GoldRule, Monogram } from '../../assets/svg/botanicals';
import { wedding } from '../../data/wedding';
import { usePdfLink } from '../../hooks/usePdfLink';
import { useShareInvite } from '../../hooks/useShareInvite';
import { useI18n } from '../../i18n';
import { usePageTransition } from '../Curtain';

/**
 * The end of the card: monogram, the closing line, a quiet row of three text links
 * (PDF, share, back to the card) and the fine print. Bottom padding (in .footer-end) keeps
 * the last line clear of the floating menu and music discs.
 */
export function Footer() {
  const { t, L, lang, date, coupleText } = useI18n();
  const pdf = usePdfLink(lang);
  const go = usePageTransition();
  const share = useShareInvite();
  const { bride, groom } = wedding.couple;

  const pdfLabel = (
    <>
      <Download aria-hidden="true" />
      {t.footer.downloadPdf}
    </>
  );

  return (
    <footer className="footer-end fade-t relative overflow-hidden pt-16 text-center sm:pt-20">
      {/* the fold: gold hairline with a diamond */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 flex items-center">
        <span className="h-px flex-1 bg-gradient-to-r from-gold/0 via-gold/60 to-gold/90" />
        <span className="mx-2 size-2 rotate-45 border border-gold bg-ivory" />
        <span className="h-px flex-1 bg-gradient-to-l from-gold/0 via-gold/60 to-gold/90" />
      </div>

      <div aria-hidden="true" className="mx-auto w-24 sm:w-28">
        <Monogram first={bride.name.en.charAt(0)} second={groom.name.en.charAt(0)} className="h-auto w-full" />
      </div>
      <p className={`mx-auto mt-5 max-w-[36rem] px-6 font-display text-[clamp(1.3rem,4.6vw,1.8rem)] text-rosewine ${lang === 'en' ? 'leading-[1.35]' : 'leading-[1.75]'} text-balance`}>
        {t.footer.closing}
      </p>
      <p className="mt-2 px-6 font-body leading-(--lh-body) text-forest/85">{t.footer.awaiting(L(wedding.brideFamily.surname))}</p>

      <GoldRule className="mt-9" />

      <div className="mt-5 px-6">
        <ul className="flex flex-col items-center sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
          <li>
            {pdf.isFile ? (
              <a href={pdf.href} download={pdf.filename} className="q-link">
                {pdfLabel}
              </a>
            ) : (
              <Link to={pdf.to} className="q-link">
                {pdfLabel}
              </Link>
            )}
          </li>
          <li aria-hidden="true" className="q-sep hidden sm:inline-block" />
          <li>
            <button type="button" onClick={share} className="q-link">
              <Share2 aria-hidden="true" />
              {t.footer.share}
            </button>
          </li>
          <li aria-hidden="true" className="q-sep hidden sm:inline-block" />
          <li>
            <button type="button" onClick={() => go('/')} className="q-link">
              <ArrowLeft aria-hidden="true" />
              {t.footer.backToCard}
            </button>
          </li>
        </ul>
      </div>

      <p className="mt-8 px-6 font-body text-[0.9rem] leading-(--lh-body) text-ink/55">
        {coupleText()} · {date(wedding.weddingDate, 'short')}
      </p>
    </footer>
  );
}
