import { useAuthStore } from '../store/useAuthStore';
import { MOCK_FAILING_EMAIL } from '../services/authService';

jest.useFakeTimers();

// login() waits on a fake delay; advance the fake clock so it finishes instantly.
const runLogin = async (email: string) => {
  const result = useAuthStore
    .getState()
    .login({ email, password: 'secret1' })
    .then(
      () => null,
      (error: Error) => error,
    );
  await jest.runAllTimersAsync();
  const error = await result;
  if (error) {
    throw error;
  }
};

describe('useAuthStore', () => {
  beforeEach(async () => {
    await useAuthStore.getState().logout();
  });

  it('logs in, keeps the session, and logs out', async () => {
    await runLogin('mona@example.com');
    expect(useAuthStore.getState().status).toBe('signedIn');

    // Simulate an app restart: state resets, the session is read back from the Keychain.
    useAuthStore.setState({ status: 'checking', user: null });
    await useAuthStore.getState().restoreSession();
    expect(useAuthStore.getState().user?.email).toBe('mona@example.com');

    await useAuthStore.getState().logout();
    await useAuthStore.getState().restoreSession();
    expect(useAuthStore.getState().status).toBe('signedOut');
  });

  it('stays signed out when the credentials are rejected', async () => {
    await expect(runLogin(MOCK_FAILING_EMAIL)).rejects.toThrow(
      'auth.errors.invalidCredentials',
    );
    expect(useAuthStore.getState().status).toBe('signedOut');
  });
});
