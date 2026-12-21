import React from 'react';
import {
  ScrollView,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { AppScreenProps } from '@/app/navigation';
import { errorMessageKey } from '@/shared/api';
import { ImageSize, tmdbImageUrl } from '@/shared/config';
import { AppText, RatingBadge, StateView } from '@/shared/components';
import { useIsTablet } from '@/shared/hooks';
import { colors, spacing } from '@/shared/theme';
import { formatDate } from '@/shared/utils';
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import type { MovieDetails } from '../api/types';
import { CastList } from '../components/CastList';
import { GenreChips } from '../components/GenreChips';
import { ImageCarousel } from '../components/ImageCarousel';
import { useMovieDetails } from '../hooks/useMovieDetails';

const MAX_CAROUSEL_IMAGES = 10;
/** On tablets the images take this share of the width; the text takes the rest. */
const TABLET_IMAGE_PANE = 0.45;

/** Backdrops for the carousel; if a movie has none, fall back to its poster. */
function carouselImages(movie: MovieDetails): string[] {
  const backdrops = movie.images?.backdrops ?? [];
  const paths = backdrops.length
    ? backdrops.slice(0, MAX_CAROUSEL_IMAGES).map(image => image.file_path)
    : [movie.backdrop_path ?? movie.poster_path];
  return paths
    .map(path => tmdbImageUrl(path, ImageSize.backdrop))
    .filter((url): url is string => url !== null);
}

export function MovieDetailsScreen({ route }: AppScreenProps<'MovieDetails'>) {
  const { t } = useTranslation();
  const insets = useSafeAreaInsets();
  const isTablet = useIsTablet();
  const { width } = useWindowDimensions();
  const {
    data: movie,
    isPending,
    isError,
    error,
    refetch,
  } = useMovieDetails(route.params.movieId);

  if (isPending) {
    return <StateView state="loading" />;
  }
  if (isError) {
    return (
      <StateView
        state="error"
        message={t(errorMessageKey(error))}
        onRetry={refetch}
      />
    );
  }

  const releaseDate = formatDate(movie.release_date);

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={{ paddingBottom: insets.bottom + spacing.xl }}
    >
      {/* Phone: images on top, text below. Tablet: side by side (the row flips in RTL). */}
      <View style={isTablet && styles.tabletRow}>
        <ImageCarousel
          images={carouselImages(movie)}
          width={isTablet ? width * TABLET_IMAGE_PANE : width}
        />

        <View style={[styles.body, isTablet && styles.tabletBody]}>
          <View style={styles.titleRow}>
            <AppText variant="title" style={styles.title}>
              {movie.title}
            </AppText>
            <FavoriteButton movie={movie} />
          </View>
          {!!movie.tagline && (
            <AppText color="textMuted">{movie.tagline}</AppText>
          )}

          <View style={styles.metaRow}>
            <RatingBadge rating={movie.vote_average} />
            <AppText color="textMuted">
              {releaseDate
                ? t('details.released', { date: releaseDate })
                : t('details.unknownDate')}
            </AppText>
          </View>

          {movie.genres.length > 0 && (
            <View style={styles.section}>
              <AppText variant="subheading">{t('details.genres')}</AppText>
              <GenreChips genres={movie.genres} />
            </View>
          )}

          <View style={styles.section}>
            <AppText variant="subheading">{t('details.overview')}</AppText>
            <AppText color={movie.overview ? 'text' : 'textMuted'}>
              {movie.overview || t('details.noOverview')}
            </AppText>
          </View>

          {!!movie.credits?.cast.length && (
            <View style={styles.section}>
              <AppText variant="subheading">{t('details.cast')}</AppText>
              <CastList cast={movie.credits.cast} />
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.background },
  body: {
    paddingHorizontal: spacing.md,
    paddingTop: spacing.lg,
    gap: spacing.md,
  },
  tabletRow: { flexDirection: 'row', alignItems: 'flex-start' },
  tabletBody: { flex: 1, paddingTop: spacing.md },
  titleRow: { flexDirection: 'row', alignItems: 'flex-start', gap: spacing.md },
  title: { flex: 1 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  section: { gap: spacing.sm, marginTop: spacing.sm },
});
