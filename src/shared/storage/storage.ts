import { createMMKV } from 'react-native-mmkv';

/**
 * App-wide key-value storage (MMKV: native, synchronous, much faster than AsyncStorage).
 * Use for small, non-secret preferences. Secrets (tokens) go to the Keychain instead.
 */
export const storage = createMMKV({ id: 'movie-explorer' });

/** Every storage key in one place, so nothing collides or gets misspelled. */
export const StorageKeys = {
  language: 'settings.language',
} as const;
