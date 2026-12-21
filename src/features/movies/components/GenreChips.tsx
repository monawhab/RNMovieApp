import React from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/shared/components';
import { colors, radius, spacing } from '@/shared/theme';
import type { Genre } from '../api/types';

/** Genres as wrapping pills. flexDirection 'row' starts from the right in Arabic automatically. */
export function GenreChips({ genres }: { genres: Genre[] }) {
  return (
    <View style={styles.row}>
      {genres.map(genre => (
        <View key={genre.id} style={styles.chip}>
          <AppText variant="caption">{genre.name}</AppText>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  chip: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
});
