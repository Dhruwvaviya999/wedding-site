/**
 * npm run build:og
 *
 * Captures the link-preview image (WhatsApp, Facebook, X…) from /print?og=1
 *   public/og-share.jpg        1200 × 630
 * and the iPhone home-screen icon from public/favicon.svg
 *   public/apple-touch-icon.png 180 × 180
 */
import { copyFileSync, existsSync, readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { DIST_DIR, PUBLIC_DIR, withPreview } from './preview-server.ts';

await withPreview(async ({ baseUrl, browser }) => {
  // 1. Share image
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(`${baseUrl}print?og=1&lang=gu`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const og = await page.waitForSelector('#og');
  const ogOut = resolve(PUBLIC_DIR, 'og-share.jpg');
  await og.screenshot({ path: ogOut, type: 'jpeg', quality: 86 });
  console.log(`• og-share.jpg (${Math.round(statSync(ogOut).size / 1024)} KB)`);

  // 2. Apple touch icon (iOS rounds the corners itself, so fill the whole square)
  const svg = readFileSync(resolve(PUBLIC_DIR, 'favicon.svg'), 'utf8');
  const icon = await browser.newPage({ viewport: { width: 180, height: 180 }, deviceScaleFactor: 1 });
  await icon.setContent(
    `<html><body style="margin:0;background:#FBF6EE">
       <div style="width:180px;height:180px">${svg.replace('<svg ', '<svg width="180" height="180" ')}</div>
     </body></html>`,
  );
  const iconOut = resolve(PUBLIC_DIR, 'apple-touch-icon.png');
  await icon.screenshot({ path: iconOut, clip: { x: 0, y: 0, width: 180, height: 180 } });
  console.log('• apple-touch-icon.png');

  if (existsSync(DIST_DIR)) {
    copyFileSync(ogOut, resolve(DIST_DIR, 'og-share.jpg'));
    copyFileSync(iconOut, resolve(DIST_DIR, 'apple-touch-icon.png'));
  }
});

console.log('\nDone. Remember: og:image must be an absolute URL, so set siteUrl in src/data/wedding.ts to your real domain.');
