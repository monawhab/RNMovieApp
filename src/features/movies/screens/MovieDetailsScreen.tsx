import React from 'react';
import { ActivityIndicator } from 'react-native';
import { useTranslation } from 'react-i18next';
import type { AppScreenProps } from '@/app/navigation';
import { errorMessageKey } from '@/shared/api';
import { AppText, Button, Screen } from '@/shared/components';
import { colors } from '@/shared/theme';
import { useMovieDetails } from '../hooks/useMovieDetails';

// Temporary: proves the details request works. The real screen comes in step 7.
export function MovieDetailsScreen({ route }: AppScreenProps<'MovieDetails'>) {
  const { t } = useTranslation();
  const {
    data: movie,
    isPending,
    isError,
    error,
    refetch,
  } = useMovieDetails(route.params.movieId);

  return (
    <Screen edges={['bottom', 'left', 'right']} scrollable>
      {isPending && <ActivityIndicator color={colors.primary} />}
      {isError && (
        <>
          <AppText color="error">{t(errorMessageKey(error))}</AppText>
          <Button title={t('common.retry')} onPress={() => refetch()} />
        </>
      )}
      {movie && (
        <>
          <AppText variant="heading">{movie.title}</AppText>
          <AppText color="textMuted">
            {movie.genres.map(g => g.name).join(' · ')}
          </AppText>
          <AppText color="textMuted">
            {t('details.imagesCount', {
              count: movie.images?.backdrops.length ?? 0,
            })}
          </AppText>
          <AppText>{movie.overview}</AppText>
        </>
      )}
    </Screen>
  );
}
