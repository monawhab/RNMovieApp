import en from './locales/en.json';
import ar from './locales/ar.json';
import type { LanguageCode } from './languages';

export const resources = {
  en: { translation: en },
  ar: { translation: ar },
} as const satisfies Record<LanguageCode, { translation: typeof en }>;
