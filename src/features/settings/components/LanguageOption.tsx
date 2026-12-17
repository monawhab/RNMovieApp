import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { AppText } from '@/shared/components';
import { colors, radius, spacing } from '@/shared/theme';

type Props = {
  label: string;
  selected: boolean;
  onPress: () => void;
};

export function LanguageOption({ label, selected, onPress }: Props) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected }}
      onPress={onPress}
      style={[styles.row, selected && styles.selected]}
    >
      <AppText variant="subheading">{label}</AppText>
      {/* A simple dot; flexDirection 'row' automatically mirrors in RTL. */}
      <AppText color={selected ? 'primary' : 'textMuted'}>
        {selected ? '●' : '○'}
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: spacing.md,
    borderRadius: radius.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  selected: { borderColor: colors.primary },
});
