import axios from 'axios';
import { env } from '@/shared/config';
import { getCurrentLanguage, LANGUAGES } from '@/shared/i18n';
import { toApiError } from './errors';

/**
 * The single HTTP client for TMDB. Every request automatically gets:
 * - the base URL and a timeout
 * - the bearer token (from .env, never hardcoded)
 * - the current app language, so titles/overviews come back in Arabic or English
 * and every failure is converted to an ApiError.
 */
export const apiClient = axios.create({
  baseURL: env.tmdbBaseUrl,
  timeout: 15_000,
  headers: {
    Authorization: `Bearer ${env.tmdbAccessToken}`,
    Accept: 'application/json',
  },
});

apiClient.interceptors.request.use(config => {
  config.params = {
    language: LANGUAGES[getCurrentLanguage()].locale,
    ...config.params,
  };
  return config;
});

apiClient.interceptors.response.use(
  response => response,
  error => Promise.reject(toApiError(error)),
);
