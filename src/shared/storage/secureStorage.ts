import * as Keychain from 'react-native-keychain';

/**
 * Secure storage for secrets (session tokens): iOS Keychain / Android Keystore.
 * Unlike MMKV, values here are encrypted by the OS.
 */
const SESSION_SERVICE = 'movie-explorer.session';

export type StoredSession = {
  email: string;
  token: string;
};

export async function saveSession(session: StoredSession): Promise<void> {
  await Keychain.setGenericPassword(session.email, session.token, {
    service: SESSION_SERVICE,
  });
}

export async function loadSession(): Promise<StoredSession | null> {
  const credentials = await Keychain.getGenericPassword({
    service: SESSION_SERVICE,
  });
  if (!credentials) {
    return null;
  }
  return { email: credentials.username, token: credentials.password };
}

export async function clearSession(): Promise<void> {
  await Keychain.resetGenericPassword({ service: SESSION_SERVICE });
}
