import { isAxiosError } from 'axios';

export type ApiErrorKind =
  | 'network' // no internet / server unreachable
  | 'timeout'
  | 'unauthorized' // bad or missing TMDB token
  | 'notFound'
  | 'rateLimited'
  | 'server' // 5xx
  | 'unknown';

/** One error type for the whole app, so screens never deal with Axios details. */
export class ApiError extends Error {
  constructor(
    public readonly kind: ApiErrorKind,
    public readonly status?: number,
    message?: string,
  ) {
    super(message ?? kind);
    this.name = 'ApiError';
  }

  /** Retrying won't help for these (wrong token, missing movie). */
  get isRetryable(): boolean {
    return this.kind !== 'unauthorized' && this.kind !== 'notFound';
  }
}

export function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) {
    return error;
  }
  if (!isAxiosError(error)) {
    return new ApiError('unknown', undefined, String(error));
  }
  if (error.code === 'ECONNABORTED' || error.code === 'ETIMEDOUT') {
    return new ApiError('timeout');
  }
  const status = error.response?.status;
  if (!status) {
    return new ApiError('network');
  }
  if (status === 401) {
    return new ApiError('unauthorized', status);
  }
  if (status === 404) {
    return new ApiError('notFound', status);
  }
  if (status === 429) {
    return new ApiError('rateLimited', status);
  }
  if (status >= 500) {
    return new ApiError('server', status);
  }
  return new ApiError('unknown', status, error.message);
}

/** Translation key for an error, e.g. t(errorMessageKey(error)). */
export function errorMessageKey(error: unknown) {
  return `errors.${toApiError(error).kind}` as const;
}
