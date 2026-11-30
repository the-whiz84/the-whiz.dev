import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';
import { LOCALES, legacyRedirects, localizePath, parsePath } from './src/i18n/locales.ts';

const site = 'https://the-whiz.dev';

export default defineConfig({
  site,
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel({ maxDuration: 10 }),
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
      serialize(item) {
        const page = parsePath(new URL(item.url).pathname);
        if (page) {
          item.links = LOCALES.map((lang) => ({ lang, url: `${site}${localizePath(lang, page.path)}` }));
        }
        return item;
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
