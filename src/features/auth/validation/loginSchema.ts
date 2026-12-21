import { z } from 'zod';

export const PASSWORD_MIN_LENGTH = 6;

/**
 * Error messages are translation keys, not text.
 * The screen translates them, so validation works in every language.
 */
export const loginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, 'auth.errors.emailRequired')
    .pipe(z.email('auth.errors.emailInvalid')),
  password: z
    .string()
    .min(1, 'auth.errors.passwordRequired')
    .min(PASSWORD_MIN_LENGTH, 'auth.errors.passwordTooShort'),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
