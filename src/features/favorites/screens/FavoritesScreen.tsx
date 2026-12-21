import React, { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import type { AppScreenProps } from '@/app/navigation';
import { Screen, StateView } from '@/shared/components';
import { useGridColumns } from '@/shared/hooks';
import { spacing } from '@/shared/theme';
import type { MovieSummary } from '@/features/movies/api/types';
import { MovieCard } from '@/features/movies/components/MovieCard';
import { useFavoritesStore } from '../store/useFavoritesStore';

/** Saved movies in the same grid as Home. Comes from the store, so no loading or error states. */
export function FavoritesScreen({ navigation }: AppScreenProps<'Favorites'>) {
  const { t } = useTranslation();
  const numColumns = useGridColumns();
  const favorites = useFavoritesStore(state => state.favorites);

  const openMovie = useCallback(
    (movieId: number) => navigation.navigate('MovieDetails', { movieId }),
    [navigation],
  );

  const renderItem = useCallback(
    ({ item }: { item: MovieSummary }) => (
      <MovieCard movie={item} onPress={openMovie} />
    ),
    [openMovie],
  );

  return (
    <Screen edges={['left', 'right']} padded={false}>
      <FlashList
        data={favorites}
        key={numColumns}
        numColumns={numColumns}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.content}
        ListEmptyComponent={
          <StateView state="empty" message={t('favorites.empty')} />
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  content: { padding: spacing.xs },
});
