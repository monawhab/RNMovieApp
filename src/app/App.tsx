import React from 'react';
import { StatusBar } from 'react-native';
import { initI18n } from '@/shared/i18n';
import { RootNavigator } from './navigation';
import { AppProviders } from './providers/AppProviders';

// Runs once when the JS bundle loads, before the first render,
// so the first screen already has the right language and direction.
initI18n();

function App() {
  return (
    <AppProviders>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
    </AppProviders>
  );
}

export default App;
