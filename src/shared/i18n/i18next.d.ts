import 'i18next';
import type en from './locales/en.json';

// Makes t('...') keys type-checked and autocompleted from en.json.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'translation';
    resources: { translation: typeof en };
  }
}
