import React, { useEffect } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { useAuthStore } from '@/features/auth';
import { colors } from '@/shared/theme';
import { AppStack } from './AppStack';
import { AuthStack } from './AuthStack';
import { navigationTheme } from './theme';

/**
 * Picks which stack to show from the auth status. Because the two stacks are separate,
 * a logged-out user can never "go back" into the app, and logging out clears the history.
 */
export function RootNavigator() {
  const status = useAuthStore(state => state.status);
  const restoreSession = useAuthStore(state => state.restoreSession);

  useEffect(() => {
    restoreSession();
  }, [restoreSession]);

  // While reading the Keychain, show a neutral splash instead of flashing the Login screen.
  if (status === 'checking') {
    return (
      <View style={styles.splash}>
        <ActivityIndicator color={colors.primary} size="large" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={navigationTheme}>
      {status === 'signedIn' ? <AppStack /> : <AuthStack />}
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.background,
  },
});
