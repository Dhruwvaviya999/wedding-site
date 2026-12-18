/**
 * npm run build:pdf
 *
 * Prints the /print route to square 210 × 210 mm PDFs with Playwright (Chromium), into docs/:
 *   docs/invitation-wedding-gu.pdf      wedding day only: for guests invited to the wedding
 *   docs/invitation-wedding-en.pdf
 *   docs/invitation-both-days-gu.pdf    both days: for guests invited to everything
 *   docs/invitation-both-days-en.pdf
 * Text stays selectable, links stay clickable and fonts are embedded (Chromium subsets them).
 * These files are not served by the site; send them by hand (WhatsApp, email, print).
 */
import { mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT, withPreview } from './preview-server.ts';

const DOCS_DIR = resolve(ROOT, 'docs');
const LANGS = ['gu', 'en'] as const;
const VARIANTS = [
  { id: 'wedding', query: '&days=wedding', note: 'wedding day only' },
  { id: 'both-days', query: '', note: 'both days' },
] as const;
const MAX_BYTES = 5 * 1024 * 1024;

mkdirSync(DOCS_DIR, { recursive: true });

await withPreview(async ({ baseUrl, browser }) => {
  const context = await browser.newContext({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.error('  page error:', e.message));

  for (const variant of VARIANTS) {
    for (const lang of LANGS) {
      const file = `invitation-${variant.id}-${lang}.pdf`;
      const out = resolve(DOCS_DIR, file);
      process.stdout.write(`• ${file} (${variant.note}): printing… `);

      await page.goto(`${baseUrl}print?lang=${lang}${variant.query}`, { waitUntil: 'networkidle' });
      await page.waitForSelector('#print-doc[data-ready="true"]', { timeout: 30_000 });
      await page.emulateMedia({ media: 'print' });
      await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
      await page.emulateMedia({ media: 'screen' });

      const bytes = statSync(out).size;
      console.log(`${(bytes / 1024 / 1024).toFixed(2)} MB${bytes > MAX_BYTES ? '  ⚠ over 5 MB' : ''}`);
    }
  }
  await context.close();
});

console.log('\nDone. The four PDFs are in docs/.');
