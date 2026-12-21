import { createMMKV } from 'react-native-mmkv';
import type { StateStorage } from 'zustand/middleware';

/**
 * App-wide key-value storage (MMKV: native, synchronous, much faster than AsyncStorage).
 * Use for small, non-secret preferences. Secrets (tokens) go to the Keychain instead.
 */
export const storage = createMMKV({ id: 'movie-explorer' });

/** Every storage key in one place, so nothing collides or gets misspelled. */
export const StorageKeys = {
  language: 'settings.language',
  favorites: 'favorites',
} as const;

/** Lets Zustand's `persist` middleware save a store into MMKV. */
export const zustandStorage: StateStorage = {
  getItem: key => storage.getString(key) ?? null,
  setItem: (key, value) => storage.set(key, value),
  removeItem: key => {
    storage.remove(key);
  },
};
