import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { AppStack } from './AppStack';
import { AuthStack } from './AuthStack';
import { navigationTheme } from './theme';

/**
 * Picks which stack to show. Because the two stacks are separate, a logged-out user
 * can never "go back" into the app, and logging out clears the history.
 */
export function RootNavigator() {
  // TODO(step 4): read this from the auth store.
  const isSignedIn = true;

  return (
    <NavigationContainer theme={navigationTheme}>
      {isSignedIn ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}
