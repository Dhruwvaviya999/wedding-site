/**
 * Shared helper for the build scripts: serves the built site (dist/) with `vite preview`
 * and opens a headless Chromium page. Run `vite build` before using it.
 */
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { chromium, type Browser } from 'playwright';
import { preview } from 'vite';

export const ROOT = resolve(import.meta.dirname, '..');
export const PUBLIC_DIR = resolve(ROOT, 'public');
export const DIST_DIR = resolve(ROOT, 'dist');

export async function withPreview<T>(run: (ctx: { baseUrl: string; browser: Browser }) => Promise<T>): Promise<T> {
  if (!existsSync(resolve(DIST_DIR, 'index.html'))) {
    throw new Error('dist/ is missing. Run "npx vite build" first (the npm scripts do this for you).');
  }
  const server = await preview({ root: ROOT, logLevel: 'warn', preview: { port: 4179, strictPort: false, open: false } });
  const baseUrl = server.resolvedUrls?.local[0];
  if (!baseUrl) throw new Error('Could not start the preview server.');

  let browser: Browser | undefined;
  try {
    browser = await chromium.launch();
    return await run({ baseUrl: baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`, browser });
  } catch (err) {
    if (err instanceof Error && /Executable doesn't exist/i.test(err.message)) {
      console.error('\nChromium for Playwright is not installed. Run:  npx playwright install chromium\n');
    }
    throw err;
  } finally {
    await browser?.close();
    await new Promise<void>((done) => server.httpServer.close(() => done()));
  }
}
