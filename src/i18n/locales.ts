export const LOCALES = ['en', 'ro', 'de'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

/** A string in every supported locale. A missing locale fails `astro check`. */
export type L10n = Record<Locale, string>;

/** For values that read the same in every locale (route names, product names). */
export function same(value: string): L10n {
  return { en: value, ro: value, de: value };
}

export type RoutePath = `/${string}`;

export const LOCALE_META: Record<Locale, { label: string; name: string; ogLocale: string }> = {
  en: { label: 'EN', name: 'English', ogLocale: 'en_US' },
  ro: { label: 'RO', name: 'Română', ogLocale: 'ro_RO' },
  de: { label: 'DE', name: 'Deutsch', ogLocale: 'de_DE' },
};

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/**
 * `getStaticPaths` for pages under `src/pages/[...locale]/`.
 * English keeps the unprefixed URLs (`/`, `/now`); the others get `/ro`, `/de`.
 */
export function localeStaticPaths() {
  return LOCALES.map((locale) => ({
    params: { locale: locale === DEFAULT_LOCALE ? undefined : locale },
    props: { locale },
  }));
}

/** `/de/books` → `/books`; `/ro` → `/`. */
export function stripLocale(path: string): RoutePath {
  const match = path.match(/^\/([a-z]{2})(?=\/|$)/);
  const prefix = match?.[1];
  const rest = prefix && prefix !== DEFAULT_LOCALE && isLocale(prefix) ? path.slice(3) : path;
  return (rest === '' ? '/' : rest) as RoutePath;
}

/** (`de`, `/books`) → `/de/books`; (`en`, `/books`) → `/books`. */
export function localizePath(locale: Locale, path: RoutePath): RoutePath {
  if (locale === DEFAULT_LOCALE) return path;
  return path === '/' ? `/${locale}` : `/${locale}${path}`;
}

/** Localize same-site absolute paths; leave external, mailto, and file links alone. */
export function localizeHref(locale: Locale, href: string): string {
  const isPageRoute = href.startsWith('/') && !href.startsWith('//') && !href.startsWith('/files/');
  return isPageRoute ? localizePath(locale, href as RoutePath) : href;
}
