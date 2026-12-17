import React from 'react';
import { StyleSheet, Text, type TextProps } from 'react-native';
import {
  colors,
  typography,
  type ColorName,
  type TypographyVariant,
} from '@/shared/theme';

type Props = TextProps & {
  variant?: TypographyVariant;
  color?: ColorName;
  align?: 'auto' | 'center';
};

/**
 * Use this instead of <Text> everywhere.
 * textAlign "auto" follows the layout direction, so text lines up right in Arabic (RTL)
 * and left in English (LTR) without any extra code.
 */
export function AppText({
  variant = 'body',
  color = 'text',
  align = 'auto',
  style,
  ...rest
}: Props) {
  return (
    <Text
      style={[
        styles.base,
        typography[variant],
        { color: colors[color], textAlign: align },
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    writingDirection: 'auto',
  },
});
