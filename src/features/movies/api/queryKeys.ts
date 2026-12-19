import type { LanguageCode } from '@/shared/i18n';

/**
 * Cache keys for TanStack Query. The language is part of the key,
 * so Arabic and English results are cached separately.
 */
export const movieKeys = {
  all: ['movies'] as const,
  popular: (language: LanguageCode) =>
    [...movieKeys.all, 'popular', language] as const,
  details: (movieId: number, language: LanguageCode) =>
    [...movieKeys.all, 'details', movieId, language] as const,
};
