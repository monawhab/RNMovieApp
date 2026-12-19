import { create } from 'zustand';
import { clearSession, loadSession, saveSession } from '@/shared/storage';
import { login as loginRequest, type AuthUser } from '../services/authService';
import type { LoginFormValues } from '../validation/loginSchema';

type AuthStatus = 'checking' | 'signedOut' | 'signedIn';

type AuthState = {
  status: AuthStatus;
  user: AuthUser | null;
  /** Called once on app start: reads the saved session from the Keychain. */
  restoreSession: () => Promise<void>;
  login: (values: LoginFormValues) => Promise<void>;
  logout: () => Promise<void>;
};

/**
 * Global auth state (Zustand: a tiny store you read with a hook, no Provider needed).
 * The navigator watches `status` to show the Login or the App screens.
 */
export const useAuthStore = create<AuthState>(set => ({
  status: 'checking',
  user: null,

  restoreSession: async () => {
    try {
      const session = await loadSession();
      set(
        session
          ? { status: 'signedIn', user: { email: session.email } }
          : { status: 'signedOut', user: null },
      );
    } catch {
      set({ status: 'signedOut', user: null });
    }
  },

  login: async values => {
    const { user, token } = await loginRequest(values);
    await saveSession({ email: user.email, token });
    set({ status: 'signedIn', user });
  },

  logout: async () => {
    await clearSession();
    set({ status: 'signedOut', user: null });
  },
}));
