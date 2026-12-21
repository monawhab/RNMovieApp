import { getCurrentLanguage, LANGUAGES } from '@/shared/i18n';

/**
 * "2024-03-01" → "March 1, 2024" (English) or "١ مارس ٢٠٢٤" (Arabic).
 * Uses the built-in Intl API, so every language formats dates its own way.
 * Returns null for an empty or invalid date.
 */
export function formatDate(isoDate: string | null | undefined): string | null {
  if (!isoDate) {
    return null;
  }
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return null;
  }
  return date.toLocaleDateString(LANGUAGES[getCurrentLanguage()].locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC', // TMDB dates have no time; avoid shifting a day in negative time zones
  });
}
