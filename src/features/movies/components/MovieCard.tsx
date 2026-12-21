import React, { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ImageSize, tmdbImageUrl } from '@/shared/config';
import { AppText, RatingBadge, RemoteImage } from '@/shared/components';
import { colors, radius, spacing } from '@/shared/theme';
// Direct file import (not the feature index) to avoid an import cycle with FavoritesScreen.
import { FavoriteButton } from '@/features/favorites/components/FavoriteButton';
import type { MovieSummary } from '../api/types';

type Props = {
  movie: MovieSummary;
  onPress: (movieId: number) => void;
};

/**
 * One grid cell: poster, rating and title.
 * memo() skips re-rendering a card whose props didn't change while the list scrolls.
 */
export const MovieCard = memo(function MovieCardView({
  movie,
  onPress,
}: Props) {
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => onPress(movie.id)}
      accessibilityRole="button"
      accessibilityLabel={movie.title}
      style={({ pressed }) => [styles.card, pressed && styles.pressed]}
    >
      <View>
        <RemoteImage
          uri={tmdbImageUrl(movie.poster_path, ImageSize.posterSmall)}
          style={styles.poster}
          fallbackLabel={t('common.noImage')}
        />
        <View style={styles.badge}>
          <RatingBadge rating={movie.vote_average} />
        </View>
        <View style={styles.favorite}>
          <FavoriteButton movie={movie} />
        </View>
      </View>
      <AppText variant="subheading" numberOfLines={2} style={styles.title}>
        {movie.title}
      </AppText>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: spacing.xs,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  pressed: { opacity: 0.8 },
  // Width comes from the column; height follows TMDB's 2:3 poster ratio. No fixed sizes.
  poster: { width: '100%', aspectRatio: 2 / 3 },
  // `start` means left in English and right in Arabic.
  badge: { position: 'absolute', top: spacing.sm, start: spacing.sm },
  favorite: { position: 'absolute', top: spacing.sm, end: spacing.sm },
  title: { padding: spacing.sm },
});
