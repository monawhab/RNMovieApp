import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  RefreshControl,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { useTranslation } from 'react-i18next';
import type { AppScreenProps } from '@/app/navigation';
import { errorMessageKey } from '@/shared/api';
import { Button, Screen, StateView } from '@/shared/components';
import { useDebouncedValue } from '@/shared/hooks';
import { colors, spacing } from '@/shared/theme';
import type { MovieSummary } from '../api/types';
import { MovieCard } from '../components/MovieCard';
import { SearchBar } from '../components/SearchBar';
import { usePopularMovies } from '../hooks/usePopularMovies';
import { useSearchMovies } from '../hooks/useSearchMovies';

/** Wider screens (tablets, landscape) get more columns. */
const MIN_CARD_WIDTH = 160;

export function HomeScreen({ navigation }: AppScreenProps<'Home'>) {
  const { t } = useTranslation();
  const { width } = useWindowDimensions();
  const numColumns = Math.max(2, Math.floor(width / MIN_CARD_WIDTH));

  // What the user types, and the same text once they pause typing (that one hits the API).
  const [searchText, setSearchText] = useState('');
  const query = useDebouncedValue(searchText.trim(), 400);
  const isSearching = query.length > 0;

  const popular = usePopularMovies();
  const search = useSearchMovies(query);
  // Both lists have the same shape, so the screen below doesn't care which one it shows.
  const {
    data: movies,
    isPending,
    isError,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = isSearching ? search : popular;

  // useCallback keeps the same function between renders, so memo(MovieCard) can skip work.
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

  const loadMore = () => {
    if (hasNextPage && !isFetchingNextPage && !isFetchNextPageError) {
      fetchNextPage();
    }
  };

  const renderContent = () => {
    // First load: whole-area states (the search bar stays visible above them).
    if (isPending) {
      return <StateView state="loading" />;
    }
    if (isError && !movies) {
      return (
        <StateView
          state="error"
          message={t(errorMessageKey(error))}
          onRetry={refetch}
        />
      );
    }

    return (
      <FlashList
        data={movies}
        key={numColumns} // re-create the list if the column count changes (rotation)
        numColumns={numColumns}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled" // tapping a card works while the keyboard is open
        keyboardDismissMode="on-drag"
        // Infinite scroll: ask for the next page when 50% of a screen from the end.
        onEndReached={loadMore}
        onEndReachedThreshold={0.5}
        // Pull-to-refresh: reload from page 1.
        refreshControl={
          <RefreshControl
            refreshing={isRefetching && !isFetchingNextPage}
            onRefresh={() => {
              refetch();
            }}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ListEmptyComponent={
          <StateView
            state="empty"
            message={
              isSearching ? t('search.empty', { query }) : t('home.empty')
            }
          />
        }
        ListFooterComponent={
          <View style={styles.footer}>
            {isFetchingNextPage && <ActivityIndicator color={colors.primary} />}
            {isFetchNextPageError && (
              <Button
                title={t('home.loadMoreRetry')}
                variant="secondary"
                onPress={() => fetchNextPage()}
              />
            )}
          </View>
        }
      />
    );
  };

  return (
    <Screen edges={['left', 'right']} padded={false}>
      <SearchBar value={searchText} onChangeText={setSearchText} />
      <View style={styles.body}>{renderContent()}</View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  body: { flex: 1 },
  content: { padding: spacing.xs },
  footer: { paddingVertical: spacing.lg, paddingHorizontal: spacing.md },
});
