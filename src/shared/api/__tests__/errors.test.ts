import { AxiosError, AxiosHeaders } from 'axios';
import { ApiError, errorMessageKey, toApiError } from '../errors';

const httpError = (status: number) =>
  new AxiosError('fail', 'ERR', undefined, undefined, {
    status,
    statusText: '',
    data: {},
    headers: {},
    config: { headers: new AxiosHeaders() },
  });

describe('toApiError', () => {
  it.each([
    [401, 'unauthorized'],
    [404, 'notFound'],
    [429, 'rateLimited'],
    [503, 'server'],
    [400, 'unknown'],
  ])('maps HTTP %i to %s', (status, kind) => {
    expect(toApiError(httpError(status)).kind).toBe(kind);
  });

  it('maps a request with no response to a network error', () => {
    expect(
      toApiError(new AxiosError('Network Error', 'ERR_NETWORK')).kind,
    ).toBe('network');
  });

  it('maps a timeout', () => {
    expect(toApiError(new AxiosError('timeout', 'ECONNABORTED')).kind).toBe(
      'timeout',
    );
  });

  it('does not retry auth or not-found errors', () => {
    expect(new ApiError('unauthorized').isRetryable).toBe(false);
    expect(new ApiError('network').isRetryable).toBe(true);
  });

  it('gives a translation key', () => {
    expect(errorMessageKey(httpError(500))).toBe('errors.server');
  });
});
