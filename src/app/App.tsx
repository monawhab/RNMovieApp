import React from 'react';
import { StatusBar } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { initI18n } from '@/shared/i18n';
import { RootNavigator } from './navigation';

// Runs once when the JS bundle loads, before the first render,
// so the first screen already has the right language and direction.
initI18n();

function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <RootNavigator />
    </SafeAreaProvider>
  );
}

export default App;
