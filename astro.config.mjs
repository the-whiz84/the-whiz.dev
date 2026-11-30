import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { readFile, writeFile } from 'node:fs/promises';
import { DEFAULT_LOCALE, LOCALES, legacyRedirects, localizePath, parsePath } from './src/i18n/locales.ts';

const site = 'https://the-whiz.dev';

/**
 * The Vercel adapter sends every unknown path to the English /404.html. Send
 * unknown paths under /ro and /de to their own 404 page instead, so the header,
 * footer, and command palette match the visitor's language. Wraps the adapter's
 * own build:done hook, which writes config.json after user integrations run.
 */
function withLocalizedNotFound(adapter) {
  const writeVercelOutput = adapter.hooks['astro:build:done'];
  adapter.hooks['astro:build:done'] = async (options) => {
    await writeVercelOutput?.(options);
    const configUrl = new URL('./.vercel/output/config.json', import.meta.url);
    const config = JSON.parse(await readFile(configUrl, 'utf8'));
    const catchAll = config.routes.findIndex((r) => r.src === '^/.*$' && r.dest === '/404.html');
    if (catchAll === -1) throw new Error('withLocalizedNotFound: no 404 catch-all in Vercel config.json');
    const localized = LOCALES.filter((l) => l !== DEFAULT_LOCALE).map((l) => ({
      src: `^/${l}/.*$`,
      dest: `/${l}/404/index.html`,
      status: 404,
    }));
    config.routes.splice(catchAll, 0, ...localized);
    await writeFile(configUrl, JSON.stringify(config, null, 2));
  };
  return adapter;
}

export default defineConfig({
  site,
  trailingSlash: 'never',
  output: 'static',
  adapter: withLocalizedNotFound(vercel({ maxDuration: 10 })),
  i18n: {
    defaultLocale: 'en',
    locales: [...LOCALES],
    routing: { prefixDefaultLocale: false },
  },
  // Before translated slugs, /ro and /de pages used the English slugs.
  redirects: legacyRedirects(),
  integrations: [
    sitemap({
      // The built-in i18n option pairs pages by identical paths after the locale
      // prefix, which translated slugs break; build the alternates from the table.
      // Anything outside the route table (the localized 404 pages) is left out.
      serialize(item) {
        const page = parsePath(new URL(item.url).pathname);
        if (!page) return undefined;
        item.links = LOCALES.map((lang) => ({ lang, url: `${site}${localizePath(lang, page.path)}` }));
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
