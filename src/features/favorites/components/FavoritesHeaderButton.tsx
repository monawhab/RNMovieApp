import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTranslation } from 'react-i18next';
import { AppText } from '@/shared/components';
import { colors, spacing } from '@/shared/theme';

/** Header shortcut (♥) to the Favorites screen. */
export function FavoritesHeaderButton() {
  const navigation = useNavigation();
  const { t } = useTranslation();

  return (
    <Pressable
      onPress={() => navigation.navigate('Favorites')}
      accessibilityRole="button"
      accessibilityLabel={t('favorites.open')}
      hitSlop={spacing.sm}
      style={styles.button}
    >
      <AppText variant="heading" style={styles.heart}>
        ♥
      </AppText>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { paddingHorizontal: spacing.sm, justifyContent: 'center' },
  heart: { color: colors.primary },
});
