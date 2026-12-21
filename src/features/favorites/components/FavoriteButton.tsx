import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/shared/components';
import { colors, radius, spacing } from '@/shared/theme';
import type { MovieSummary } from '@/features/movies/api/types';
import { useFavoritesStore } from '../store/useFavoritesStore';

type Props = {
  movie: MovieSummary;
};

/** ♥ / ♡ toggle. Reads the store itself, so only this button re-renders when it changes. */
export function FavoriteButton({ movie }: Props) {
  const { t } = useTranslation();
  const saved = useFavoritesStore(state => state.isFavorite(movie.id));
  const toggle = useFavoritesStore(state => state.toggle);

  return (
    <Pressable
      onPress={() => toggle(movie)}
      accessibilityRole="button"
      accessibilityLabel={saved ? t('favorites.remove') : t('favorites.add')}
      accessibilityState={{ selected: saved }}
      hitSlop={spacing.sm}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <AppText variant="heading" color={saved ? 'primary' : 'text'}>
        {saved ? '♥' : '♡'}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
    backgroundColor: colors.overlay,
  },
  pressed: { opacity: 0.7 },
});
