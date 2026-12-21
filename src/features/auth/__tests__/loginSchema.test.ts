import { loginSchema } from '../validation/loginSchema';

const firstError = (input: unknown) => {
  const result = loginSchema.safeParse(input);
  return result.success ? null : result.error.issues[0]?.message;
};

describe('loginSchema', () => {
  it('accepts a valid email and password', () => {
    expect(
      firstError({ email: 'mona@example.com', password: 'secret1' }),
    ).toBeNull();
  });

  it('requires an email', () => {
    expect(firstError({ email: '', password: 'secret1' })).toBe(
      'auth.errors.emailRequired',
    );
  });

  it('rejects an invalid email', () => {
    expect(firstError({ email: 'not-an-email', password: 'secret1' })).toBe(
      'auth.errors.emailInvalid',
    );
  });

  it('rejects a short password', () => {
    expect(firstError({ email: 'mona@example.com', password: '123' })).toBe(
      'auth.errors.passwordTooShort',
    );
  });
});
