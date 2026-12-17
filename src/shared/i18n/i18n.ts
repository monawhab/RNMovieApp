import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { I18nManager } from 'react-native';
import { getLocales } from 'react-native-localize';
import RNRestart from 'react-native-restart';
import { storage, StorageKeys } from '@/shared/storage';
import {
  DEFAULT_LANGUAGE,
  isSupportedLanguage,
  LANGUAGES,
  type LanguageCode,
} from './languages';
import { resources } from './resources';

/** Saved choice first, then the phone's language if we support it, then English. */
function resolveInitialLanguage(): LanguageCode {
  const saved = storage.getString(StorageKeys.language);
  if (isSupportedLanguage(saved)) {
    return saved;
  }
  const device = getLocales()[0]?.languageCode;
  return isSupportedLanguage(device) ? device : DEFAULT_LANGUAGE;
}

/**
 * React Native reads the layout direction only when the app starts.
 * Returns true if the native direction had to change (the app must restart to show it).
 */
function applyDirection(language: LanguageCode): boolean {
  const shouldBeRTL = LANGUAGES[language].isRTL;
  if (I18nManager.isRTL === shouldBeRTL) {
    return false;
  }
  I18nManager.allowRTL(shouldBeRTL);
  I18nManager.forceRTL(shouldBeRTL);
  return true;
}

export function initI18n() {
  const language = resolveInitialLanguage();

  i18n.use(initReactI18next).init({
    resources,
    lng: language,
    fallbackLng: DEFAULT_LANGUAGE,
    interpolation: { escapeValue: false }, // React already escapes output
    returnNull: false,
  });

  // First launch on an Arabic phone (or a mismatch): fix direction and restart once.
  if (applyDirection(language)) {
    RNRestart.restart();
  }
}

/** Switch language, remember it, and restart if the text direction flips. */
export async function changeLanguage(language: LanguageCode) {
  storage.set(StorageKeys.language, language);
  await i18n.changeLanguage(language);
  if (applyDirection(language)) {
    RNRestart.restart();
  }
}

/** True if switching to this language needs an app restart (LTR <-> RTL). */
export const needsRestartFor = (language: LanguageCode) =>
  LANGUAGES[language].isRTL !== I18nManager.isRTL;

export const getCurrentLanguage = (): LanguageCode =>
  isSupportedLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE;

export default i18n;
