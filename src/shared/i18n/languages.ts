/**
 * Supported languages. To add a language:
 * 1. add a JSON file in ./locales with the same keys as en.json
 * 2. add one entry here and one line in ./resources.ts
 */
export const LANGUAGES = {
  en: { label: 'English', isRTL: false, locale: 'en-US' },
  ar: { label: 'العربية', isRTL: true, locale: 'ar-SA' },
} as const;

export type LanguageCode = keyof typeof LANGUAGES;

export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export const isSupportedLanguage = (
  code: string | undefined,
): code is LanguageCode => !!code && code in LANGUAGES;
