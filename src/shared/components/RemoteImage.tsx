import React, { useState } from 'react';
import {
  Image,
  StyleSheet,
  View,
  type ImageStyle,
  type StyleProp,
} from 'react-native';
import { colors } from '@/shared/theme';
import { AppText } from './AppText';

type Props = {
  uri: string | null;
  style: StyleProp<ImageStyle>;
  /** Short text shown when there is no image (never a fake picture). */
  fallbackLabel: string;
  accessibilityLabel?: string;
};

/** An image from the network, with a plain placeholder when it's missing or fails to load. */
export function RemoteImage({
  uri,
  style,
  fallbackLabel,
  accessibilityLabel,
}: Props) {
  const [failed, setFailed] = useState(false);

  if (!uri || failed) {
    return (
      <View
        style={[style, styles.fallback]}
        accessibilityLabel={accessibilityLabel}
      >
        <AppText variant="caption" color="textMuted" align="center">
          {fallbackLabel}
        </AppText>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={[style, styles.image]}
      resizeMode="cover"
      onError={() => setFailed(true)}
      accessibilityLabel={accessibilityLabel}
    />
  );
}

const styles = StyleSheet.create({
  image: { backgroundColor: colors.surfaceAlt }, // visible while loading
  fallback: {
    backgroundColor: colors.surfaceAlt,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
