import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { AppScreenProps } from '@/app/navigation';
import { errorMessageKey } from '@/shared/api';
import { AppText, Button, Screen } from '@/shared/components';
import { colors, spacing } from '@/shared/theme';
import { usePopularMovies } from '../hooks/usePopularMovies';

// Temporary: proves the API layer works. The real movie list replaces this in step 6.
export function HomeScreen({ navigation }: AppScreenProps<'Home'>) {
  const { t } = useTranslation();
  const {
    data: movies,
    isPending,
    isError,
    error,
    refetch,
  } = usePopularMovies();

  return (
    <Screen edges={['bottom', 'left', 'right']}>
      <View style={styles.content}>
        {isPending && <ActivityIndicator color={colors.primary} />}
        {isError && (
          <>
            <AppText color="error">{t(errorMessageKey(error))}</AppText>
            <Button title={t('common.retry')} onPress={() => refetch()} />
          </>
        )}
        {movies && (
          <>
            <AppText variant="heading">
              {t('home.loadedCount', { count: movies.length })}
            </AppText>
            {movies.slice(0, 5).map(movie => (
              <AppText key={movie.id} color="textMuted">
                {movie.title} · ★ {movie.vote_average.toFixed(1)}
              </AppText>
            ))}
            <Button
              title={t('home.openSampleMovie')}
              onPress={() =>
                navigation.navigate('MovieDetails', { movieId: movies[0].id })
              }
            />
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { flex: 1, justifyContent: 'center', gap: spacing.md },
});
