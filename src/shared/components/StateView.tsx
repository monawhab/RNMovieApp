import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { colors, spacing } from '@/shared/theme';
import { AppText } from './AppText';
import { Button } from './Button';

type Props =
  | { state: 'loading' }
  | { state: 'error'; message: string; onRetry: () => void }
  | { state: 'empty'; message: string };

/** Full-screen loading / error / empty placeholder, reused by every data screen. */
export function StateView(props: Props) {
  const { t } = useTranslation();

  return (
    <View style={styles.container}>
      {props.state === 'loading' && (
        <ActivityIndicator size="large" color={colors.primary} />
      )}
      {props.state !== 'loading' && (
        <AppText
          align="center"
          color={props.state === 'error' ? 'error' : 'textMuted'}
        >
          {props.message}
        </AppText>
      )}
      {props.state === 'error' && (
        <Button title={t('common.retry')} onPress={props.onRetry} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.md,
    padding: spacing.lg,
  },
});
