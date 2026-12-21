import type { LoginFormValues } from '../validation/loginSchema';

export type AuthUser = { email: string };
export type LoginResult = { user: AuthUser; token: string };

/** Thrown for a wrong email/password; `code` is a translation key. */
export class AuthError extends Error {
  constructor(public readonly code: string) {
    super(code);
    this.name = 'AuthError';
  }
}

const FAKE_NETWORK_DELAY_MS = 800;
/** Demo account that always fails, to show the error state in a review. */
export const MOCK_FAILING_EMAIL = 'fail@example.com';

const wait = (ms: number) =>
  new Promise<void>(resolve => setTimeout(resolve, ms));

/**
 * Mock authentication (the task allows it). Any valid email + password is accepted.
 * Swapping in a real backend only means changing this function.
 */
export async function login({
  email,
  password,
}: LoginFormValues): Promise<LoginResult> {
  await wait(FAKE_NETWORK_DELAY_MS);

  if (email.toLowerCase() === MOCK_FAILING_EMAIL) {
    throw new AuthError('auth.errors.invalidCredentials');
  }

  // A real API would return a signed token; this one is clearly fake.
  const token = `mock-token-${Date.now()}-${password.length}`;
  return { user: { email }, token };
}
