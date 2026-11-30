import type { Locale } from '../i18n/locales';

export const BUCHAREST_TIMEZONE = 'Europe/Bucharest';

// en-GB keeps the 24-hour "EET" style; de-DE renders the zone as "OEZ".
const CLOCK_INTL_LOCALE: Record<Locale, string> = { en: 'en-GB', ro: 'ro-RO', de: 'de-DE' };

const formatters = new Map<Locale, Intl.DateTimeFormat>();

function clockFormatter(locale: Locale): Intl.DateTimeFormat {
  let formatter = formatters.get(locale);
  if (!formatter) {
    formatter = new Intl.DateTimeFormat(CLOCK_INTL_LOCALE[locale], {
      timeZone: BUCHAREST_TIMEZONE,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZoneName: 'short',
    });
    formatters.set(locale, formatter);
  }
  return formatter;
}

export function formatBucharestClock(date: Date = new Date(), locale: Locale = 'en'): string {
  const parts = clockFormatter(locale).formatToParts(date);
  const hour = parts.find((p) => p.type === 'hour')?.value ?? '';
  const minute = parts.find((p) => p.type === 'minute')?.value ?? '';
  const tz = parts.find((p) => p.type === 'timeZoneName')?.value ?? 'EET';
  return hour && minute ? `${hour}:${minute} ${tz}` : '';
}
