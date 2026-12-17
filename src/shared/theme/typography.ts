import type { TextStyle } from 'react-native';
import { moderateScale } from './responsive';

// One place for text styles. AppText picks one of these by name via its `variant` prop.
export const typography = {
  title: {
    fontSize: moderateScale(28),
    fontWeight: '700',
    lineHeight: moderateScale(34),
  },
  heading: {
    fontSize: moderateScale(20),
    fontWeight: '700',
    lineHeight: moderateScale(26),
  },
  subheading: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    lineHeight: moderateScale(22),
  },
  body: {
    fontSize: moderateScale(15),
    fontWeight: '400',
    lineHeight: moderateScale(22),
  },
  caption: {
    fontSize: moderateScale(12),
    fontWeight: '400',
    lineHeight: moderateScale(16),
  },
  button: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    lineHeight: moderateScale(20),
  },
} satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof typography;
