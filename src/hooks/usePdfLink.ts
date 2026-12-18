import { useEffect, useState } from 'react';
import { wedding, type Lang } from '../data/wedding';
import { asset, fileExists } from '../lib/asset';

export type PdfLink =
  /** A real PDF file in /public. */
  | { isFile: true; href: string; filename: string }
  /** No PDF built yet: the printable page, which can be saved as PDF from the browser. */
  | { isFile: false; to: string };

/** Link for the "Download PDF" button in the active language. */
export function usePdfLink(lang: Lang): PdfLink {
  const file = asset(wedding.pdf[lang]);
  const [exists, setExists] = useState(false);

  useEffect(() => {
    let alive = true;
    void fileExists(file, 'application/pdf').then((ok) => {
      if (alive) setExists(ok);
    });
    return () => {
      alive = false;
    };
  }, [file]);

  return exists
    ? { isFile: true, href: file, filename: `Pooja-Mayur-invitation-${lang}.pdf` }
    : { isFile: false, to: `/print?lang=${lang}` };
}
