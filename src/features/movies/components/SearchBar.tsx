import React from 'react';
import {
  I18nManager,
  Pressable,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/shared/components';
import { colors, radius, spacing, typography } from '@/shared/theme';

type Props = {
  value: string;
  onChangeText: (text: string) => void;
};

/** Search input with a clear (✕) button. Shown above the Home list. */
export function SearchBar({ value, onChangeText }: Props) {
  const { t } = useTranslation();

  return (
    <View style={styles.row}>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={t('search.placeholder')}
        placeholderTextColor={colors.textMuted}
        selectionColor={colors.primary}
        accessibilityLabel={t('search.placeholder')}
        autoCorrect={false}
        returnKeyType="search"
        style={styles.input}
      />
      {value.length > 0 && (
        <Pressable
          onPress={() => onChangeText('')}
          accessibilityRole="button"
          accessibilityLabel={t('search.clear')}
          hitSlop={spacing.sm}
        >
          <AppText color="textMuted">✕</AppText>
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    margin: spacing.sm,
    paddingHorizontal: spacing.md,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
  },
  input: {
    flex: 1,
    minHeight: 44,
    color: colors.text,
    fontSize: typography.body.fontSize,
    // TextInput doesn't follow RTL by itself, same as TextField.
    textAlign: I18nManager.isRTL ? 'right' : 'left',
  },
});
