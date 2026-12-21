/* eslint-env jest */
// Native modules don't exist in Jest (it runs in Node), so we replace them with fakes.
jest.mock('react-native-nitro-modules', () => ({
  NitroModules: { createHybridObject: jest.fn() },
}));
// react-native-mmkv switches to an in-memory mock by itself under Jest.
jest.mock('react-native-localize', () => ({
  getLocales: () => [
    {
      languageCode: 'en',
      countryCode: 'US',
      languageTag: 'en-US',
      isRTL: false,
    },
  ],
}));
jest.mock('react-native-restart', () => ({ restart: jest.fn() }));

// In-memory fake Keychain.
jest.mock('react-native-keychain', () => {
  let stored = null;
  return {
    setGenericPassword: jest.fn(async (username, password) => {
      stored = { username, password };
      return { service: 'mock', storage: 'mock' };
    }),
    getGenericPassword: jest.fn(async () => stored || false),
    resetGenericPassword: jest.fn(async () => {
      stored = null;
      return true;
    }),
  };
});

// .env values for tests (the real ones are compiled into the native app).
jest.mock('react-native-config', () => ({
  TMDB_ACCESS_TOKEN: 'test-token',
  TMDB_BASE_URL: 'https://api.themoviedb.org/3',
  TMDB_IMAGE_BASE_URL: 'https://image.tmdb.org/t/p',
}));
