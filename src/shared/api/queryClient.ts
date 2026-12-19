import { AppState, Platform, type AppStateStatus } from 'react-native';
import { focusManager, QueryClient } from '@tanstack/react-query';
import { ApiError } from './errors';

const MAX_RETRIES = 2;

/**
 * TanStack Query caches server data, de-duplicates requests and handles
 * loading / error / retry / refetch for us.
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000, // data counts as fresh for 5 minutes
      gcTime: 30 * 60 * 1000, // unused data is kept in memory for 30 minutes
      retry: (failureCount, error) =>
        failureCount < MAX_RETRIES &&
        (!(error instanceof ApiError) || error.isRetryable),
    },
  },
});

/** On mobile there's no "window focus": treat coming back to the app as focus, to refresh stale data. */
function onAppStateChange(status: AppStateStatus) {
  if (Platform.OS !== 'web') {
    focusManager.setFocused(status === 'active');
  }
}
AppState.addEventListener('change', onAppStateChange);
