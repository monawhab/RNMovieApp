import React from 'react';
import { StyleSheet, View } from 'react-native';
import { colors, radius, spacing } from '@/shared/theme';
import { AppText } from './AppText';

/** "★ 7.5" pill for a TMDB vote average (0–10). */
export function RatingBadge({ rating }: { rating: number }) {
  return (
    <View style={styles.badge}>
      <AppText variant="caption" color="rating">
        ★ {rating.toFixed(1)}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xxs,
    borderRadius: radius.pill,
    backgroundColor: colors.overlay,
  },
});
