import { moderateScale } from './responsive';

// 4-point spacing scale, lightly scaled to the screen width.
export const spacing = {
  xxs: moderateScale(2),
  xs: moderateScale(4),
  sm: moderateScale(8),
  md: moderateScale(16),
  lg: moderateScale(24),
  xl: moderateScale(32),
  xxl: moderateScale(48),
} as const;

export const radius = {
  sm: moderateScale(6),
  md: moderateScale(12),
  lg: moderateScale(20),
  pill: 999,
} as const;
