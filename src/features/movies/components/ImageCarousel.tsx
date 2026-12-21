import React, { useCallback, useRef, useState } from 'react';
import {
  FlatList,
  StyleSheet,
  useWindowDimensions,
  View,
  type ListViewToken,
} from 'react-native';
import { useTranslation } from 'react-i18next';
import { RemoteImage } from '@/shared/components';
import { colors, radius, spacing } from '@/shared/theme';

type Props = {
  /** Full image URLs. An empty list shows the "No image" placeholder. */
  images: string[];
  /** Carousel width; defaults to the full screen width (tablets pass a narrower pane). */
  width?: number;
};

const ASPECT_RATIO = 16 / 9; // TMDB backdrops are 16:9

/**
 * Swipeable, full-width image carousel with page dots.
 * Built on a horizontal FlatList with pagingEnabled (one image per swipe),
 * so it needs no extra library and mirrors correctly in RTL.
 */
export function ImageCarousel({ images, width: widthProp }: Props) {
  const { t } = useTranslation();
  const { width: screenWidth } = useWindowDimensions();
  const width = widthProp ?? screenWidth;
  const height = width / ASPECT_RATIO;
  const [activeIndex, setActiveIndex] = useState(0);

  // Which image is on screen? Works the same in LTR and RTL (unlike reading scroll offsets).
  const onViewableItemsChanged = useRef(
    ({ viewableItems }: { viewableItems: ListViewToken[] }) => {
      const first = viewableItems[0];
      if (first?.index != null) {
        setActiveIndex(first.index);
      }
    },
  ).current;

  const renderItem = useCallback(
    ({ item }: { item: string }) => (
      <RemoteImage
        uri={item}
        style={{ width, height }}
        fallbackLabel={t('common.noImage')}
      />
    ),
    [width, height, t],
  );

  if (images.length === 0) {
    return (
      <RemoteImage
        uri={null}
        style={{ width, height }}
        fallbackLabel={t('common.noImage')}
      />
    );
  }

  return (
    // Fixed size so a horizontal list doesn't stretch over the whole row on tablets.
    <View style={{ width, height }}>
      <FlatList
        data={images}
        keyExtractor={item => item}
        renderItem={renderItem}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onViewableItemsChanged={onViewableItemsChanged}
        viewabilityConfig={{ itemVisiblePercentThreshold: 60 }}
        // Every page has the same width, so the list can jump without measuring.
        getItemLayout={(_, index) => ({
          length: width,
          offset: width * index,
          index,
        })}
      />
      {images.length > 1 && (
        <View style={styles.dots} accessibilityRole="adjustable">
          {images.map((uri, index) => (
            <View
              key={uri}
              style={[styles.dot, index === activeIndex && styles.dotActive]}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  dots: {
    position: 'absolute',
    bottom: spacing.sm,
    alignSelf: 'center',
    flexDirection: 'row',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: radius.pill,
    backgroundColor: colors.overlay,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.textMuted,
  },
  dotActive: { backgroundColor: colors.text, width: 14 },
});
