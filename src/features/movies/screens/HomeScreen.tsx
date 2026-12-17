import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { AppScreenProps } from '@/app/navigation';
import { AppText, Button, Screen } from '@/shared/components';
import { spacing } from '@/shared/theme';

// Placeholder: the real movie list comes in step 6.
export function HomeScreen({ navigation }: AppScreenProps<'Home'>) {
  const { t } = useTranslation();

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <View style={styles.content}>
        <AppText variant="heading">{t('common.appName')}</AppText>
        <AppText color="textMuted">{t('home.placeholder')}</AppText>
        <Button
          title={t('home.openSampleMovie')}
          onPress={() => navigation.navigate('MovieDetails', { movieId: 550 })}
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', gap: spacing.md },
});
