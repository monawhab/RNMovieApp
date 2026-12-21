import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { ImageSize, tmdbImageUrl } from '@/shared/config';
import { AppText, RemoteImage } from '@/shared/components';
import { moderateScale, spacing } from '@/shared/theme';
import type { CastMember } from '../api/types';

const MAX_CAST = 15;
const PHOTO_SIZE = moderateScale(72);

/**
 * Horizontal row of actors: round photo (or a placeholder), name and role.
 * A horizontal FlatList flips direction by itself in Arabic (RTL).
 */
export function CastList({ cast }: { cast: CastMember[] }) {
  const { t } = useTranslation();

  return (
    <FlatList
      horizontal
      data={cast.slice(0, MAX_CAST)}
      keyExtractor={member => String(member.id)}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.list}
      renderItem={({ item }) => (
        <View style={styles.member}>
          <RemoteImage
            uri={tmdbImageUrl(item.profile_path, ImageSize.profile)}
            style={styles.photo}
            fallbackLabel={t('common.noImage')}
            accessibilityLabel={item.name}
          />
          <AppText variant="caption" align="center" numberOfLines={2}>
            {item.name}
          </AppText>
          <AppText
            variant="caption"
            color="textMuted"
            align="center"
            numberOfLines={2}
          >
            {item.character}
          </AppText>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { gap: spacing.md },
  member: {
    width: PHOTO_SIZE + spacing.md,
    alignItems: 'center',
    gap: spacing.xxs,
  },
  photo: {
    width: PHOTO_SIZE,
    height: PHOTO_SIZE,
    borderRadius: PHOTO_SIZE / 2,
    overflow: 'hidden',
  },
});
