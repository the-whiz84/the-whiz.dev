import type { Locale } from '../i18n/locales';

// First IT job: August 2012 (month is zero-based).
const START_YEAR = 2012;
const START_MONTH = 7;

/** Full years in IT, worded for the locale ("14 years", "20 de ani"). */
export function formatYearsInIt(locale: Locale, now: Date = new Date()): string {
  const years = now.getFullYear() - START_YEAR - (now.getMonth() < START_MONTH ? 1 : 0);
  return new Intl.NumberFormat(locale, { style: 'unit', unit: 'year', unitDisplay: 'long' }).format(years);
}
