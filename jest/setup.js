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
