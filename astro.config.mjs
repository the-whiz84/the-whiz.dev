import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://the-whiz.dev',
  trailingSlash: 'never',
  output: 'static',
  adapter: vercel({ maxDuration: 10 }),
  // Keep in sync with LOCALES in src/i18n/locales.ts.
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ro', 'de'],
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    sitemap({
      i18n: { defaultLocale: 'en', locales: { en: 'en', ro: 'ro', de: 'de' } },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
