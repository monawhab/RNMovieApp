import Config from 'react-native-config';

/**
 * The only place in the app that reads environment values.
 * Everything else imports `env` from here, never `react-native-config` directly.
 */
function required(key: keyof typeof Config, value: string | undefined): string {
  if (!value) {
    throw new Error(
      `Missing env value "${String(
        key,
      )}". Copy .env.example to .env and fill it in, then rebuild the app.`,
    );
  }
  return value;
}

export const env = {
  tmdbAccessToken: required('TMDB_ACCESS_TOKEN', Config.TMDB_ACCESS_TOKEN),
  tmdbBaseUrl: required('TMDB_BASE_URL', Config.TMDB_BASE_URL),
  tmdbImageBaseUrl: required('TMDB_IMAGE_BASE_URL', Config.TMDB_IMAGE_BASE_URL),
} as const;
