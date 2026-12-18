import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { wedding } from './src/data/wedding.ts';

function escapeAttr(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

/** Fills the share-preview tags in index.html from src/data/wedding.ts, so names live in one place. */
function weddingMeta(): Plugin {
  const { bride, groom } = wedding.couple;
  const hall = wedding.venues.hall;
  const site = wedding.siteUrl.replace(/\/$/, '');
  const title = `શુભ વિવાહ · ${bride.name.gu} અને ${groom.name.gu} | ${bride.name.en} & ${groom.name.en} · 3 Feb 2027`;
  const description =
    `${bride.prefix.gu} ${bride.name.gu} અને ${groom.prefix.gu} ${groom.name.gu}ના શુભ લગ્નનું આમંત્રણ. ` +
    `You are invited to the wedding of ${bride.name.en} & ${groom.name.en}: Wednesday, 3 February 2027, ${hall.name.en}, Airoli, Navi Mumbai.`;
  const values: Record<string, string> = {
    TITLE: title,
    DESCRIPTION: description,
    OG_TITLE: `${bride.name.en} & ${groom.name.en} · Shubh Vivah · 3 February 2027`,
    URL: `${site}/`,
    IMAGE: `${site}/og-share.jpg`,
    IMAGE_ALT: `Wedding invitation of ${bride.name.en} and ${groom.name.en}`,
  };
  return {
    name: 'wedding-meta',
    transformIndexHtml(html) {
      return html.replace(/\{\{(\w+)\}\}/g, (_, key: string) => escapeAttr(values[key] ?? ''));
    },
  };
}

/**
 * Preloads the fonts the closed Gujarati card needs, so they download alongside the
 * JavaScript instead of after it (the card is the first thing every guest sees).
 */
function preloadCardFonts(): Plugin {
  const wanted = [
    /noto-serif-gujarati-gujarati-400-normal-[\w-]+\.woff2$/,
    /noto-serif-gujarati-gujarati-600-normal-[\w-]+\.woff2$/,
    /cormorant-garamond-latin-600-normal-[\w-]+\.woff2$/,
  ];
  let base = '/';
  return {
    name: 'preload-card-fonts',
    apply: 'build',
    configResolved(config) {
      base = config.base;
    },
    transformIndexHtml: {
      order: 'post',
      handler(_html, ctx) {
        if (!ctx.bundle) return [];
        const files = Object.keys(ctx.bundle);
        return wanted
          .map((re) => files.find((f) => re.test(f)))
          .filter((f): f is string => Boolean(f))
          .map((f) => ({
            tag: 'link',
            attrs: { rel: 'preload', as: 'font', type: 'font/woff2', href: `${base}${f}`, crossorigin: '' },
            injectTo: 'head' as const,
          }));
      },
    },
  };
}

/** GitHub Pages has no SPA rewrites: serving index.html as 404.html makes deep links work. */
function spaFallback(): Plugin {
  let outDir = 'dist';
  return {
    name: 'spa-404-fallback',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      const index = resolve(outDir, 'index.html');
      if (existsSync(index)) copyFileSync(index, resolve(outDir, '404.html'));
    },
  };
}

export default defineConfig({
  // For a GitHub Pages project site, build with BASE_PATH=/repo-name/
  base: process.env.BASE_PATH || '/',
  plugins: [react(), tailwindcss(), weddingMeta(), preloadCardFonts(), spaFallback()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 2048,
  },
  server: { host: true },
  preview: { host: true, port: 4173 },
});
