/**
 * npm run build:pdf
 *
 * Prints /print?lang=gu|hi|en to square 210 × 210 mm PDFs with Playwright (Chromium):
 *   public/invitation-gu.pdf, public/invitation-hi.pdf, public/invitation-en.pdf
 * and copies them into dist/ so the current build serves them too.
 * Text stays selectable and fonts are embedded (Chromium subsets them).
 */
import { copyFileSync, existsSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { wedding } from '../src/data/wedding.ts';
import { DIST_DIR, PUBLIC_DIR, withPreview } from './preview-server.ts';

const LANGS = ['gu', 'hi', 'en'] as const;
const MAX_BYTES = 5 * 1024 * 1024;

await withPreview(async ({ baseUrl, browser }) => {
  const context = await browser.newContext({ viewport: { width: 900, height: 900 }, deviceScaleFactor: 2 });
  const page = await context.newPage();
  page.on('pageerror', (e) => console.error('  page error:', e.message));

  for (const lang of LANGS) {
    const file = wedding.pdf[lang];
    const out = resolve(PUBLIC_DIR, file);
    process.stdout.write(`• ${lang}: printing… `);

    await page.goto(`${baseUrl}print?lang=${lang}`, { waitUntil: 'networkidle' });
    await page.waitForSelector('#print-doc[data-ready="true"]', { timeout: 30_000 });
    await page.emulateMedia({ media: 'print' });
    await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
    await page.emulateMedia({ media: 'screen' });

    const bytes = statSync(out).size;
    const mb = (bytes / 1024 / 1024).toFixed(2);
    console.log(`${file} (${mb} MB)${bytes > MAX_BYTES ? '  ⚠ over 5 MB' : ''}`);
    if (existsSync(DIST_DIR)) copyFileSync(out, resolve(DIST_DIR, file));
  }
  await context.close();
});

console.log('\nDone. The PDFs are in public/ (and dist/). Commit them, or rebuild before deploying.');
