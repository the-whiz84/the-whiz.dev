export const LOCALES = ['en', 'ro', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** A string in every supported locale. A missing locale fails `astro check`. */
export type L10n = Record<Locale, string>;

/** For values that read the same in every locale (route names, product names). */
export function same(value: string): L10n {
  return { en: value, ro: value, de: value };
}

/** Every page, by its English path. Code refers to pages by these keys. */
export const ROUTES = ['/', '/now', '/books', '/colophon', '/privacy', '/shdc', '/hls'] as const;
export type RoutePath = (typeof ROUTES)[number];

/**
 * URL slug of each page per locale. ASCII only: umlauts and diacritics in a path
 * get percent-encoded when shared, and filenames with them can change Unicode
 * normalization between macOS and the host.
 */
const SLUGS: Record<Exclude<RoutePath, '/'>, L10n> = {
  '/now': { en: 'now', ro: 'acum', de: 'jetzt' },
  '/books': { en: 'books', ro: 'carti', de: 'buecher' },
  '/colophon': { en: 'colophon', ro: 'colofon', de: 'kolophon' },
  '/privacy': { en: 'privacy', ro: 'confidentialitate', de: 'datenschutz' },
  '/shdc': same('shdc'),
  '/hls': same('hls'),
};

export function isRoutePath(value: string): value is RoutePath {
  return (ROUTES as readonly string[]).includes(value);
}

export const LOCALE_META: Record<Locale, { label: string; name: string; ogLocale: string }> = {
  en: { label: 'EN', name: 'English', ogLocale: 'en_US' },
  ro: { label: 'RO', name: 'Română', ogLocale: 'ro_RO' },
  de: { label: 'DE', name: 'Deutsch', ogLocale: 'de_DE' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** (`de`, `/books`) → `/de/buecher`; (`en`, `/books`) → `/books`. */
export function localizePath(locale: Locale, path: RoutePath): string {
  const slug = path === '/' ? '' : `/${SLUGS[path][locale]}`;
  if (locale === DEFAULT_LOCALE) return slug || '/';
  return `/${locale}${slug}`;
}

/** `/de/buecher` → { locale: `de`, path: `/books` }; unknown URLs → undefined. */
export function parsePath(url: string): { locale: Locale; path: RoutePath } | undefined {
  const target = url.replace(/\/+$/, '') || '/';
  for (const locale of LOCALES) {
    for (const path of ROUTES) {
      if (localizePath(locale, path) === target) return { locale, path };
    }
  }
  return undefined;
}

/** `getStaticPaths` for `src/pages/[...route].astro`: every page in every locale. */
export function routeStaticPaths() {
  return LOCALES.flatMap((locale) =>
    ROUTES.map((path) => ({
      params: { route: localizePath(locale, path).slice(1) || undefined },
      props: { locale, path },
    })),
  );
}

/**
 * Old English-slug URLs under /ro and /de (`/de/books`), redirected to the
 * translated slugs. Pages whose slug is the same in every locale need none.
 */
export function legacyRedirects(): Record<string, string> {
  const redirects: Record<string, string> = {};
  for (const locale of LOCALES) {
    if (locale === DEFAULT_LOCALE) continue;
    for (const path of ROUTES) {
      const from = path === '/' ? '' : `/${locale}${path}`;
      const to = localizePath(locale, path);
      if (from && from !== to) redirects[from] = to;
    }
  }
  return redirects;
}

/** Localize same-site page links; leave external, mailto, and file links alone. */
export function localizeHref(locale: Locale, href: string): string {
  return isRoutePath(href) ? localizePath(locale, href) : href;
}
