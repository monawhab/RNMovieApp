import React from 'react';
import { StatusBar, StyleSheet, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { AppText, Button, Screen } from '@/shared/components';
import { spacing } from '@/shared/theme';

// Temporary placeholder: replaced by the navigator in the next step.
function App() {
  return (
    <SafeAreaProvider>
      <StatusBar barStyle="light-content" />
      <Screen>
        <View style={styles.center}>
          <AppText variant="title">Movie Explorer</AppText>
          <AppText color="textMuted" style={styles.subtitle}>
            Foundation ready
          </AppText>
          <Button title="Continue" onPress={() => {}} />
        </View>
      </Screen>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', gap: spacing.md },
  subtitle: { marginBottom: spacing.md },
});

export default App;
