import { Dimensions, PixelRatio } from 'react-native';

/**
 * Sizes in the app are designed for a 375pt-wide phone and scaled to the real screen.
 * - scale: full linear scaling (use for widths, images)
 * - moderateScale: scales only part of the difference (use for fonts, padding) so
 *   things don't get huge on big phones or tiny on small ones.
 */
const BASE_WIDTH = 375;
const MAX_FACTOR = 1.3; // cap growth on large phones / tablets
const MIN_FACTOR = 0.85; // cap shrink on very small phones

const clamp = (value: number, min: number, max: number) =>
  Math.min(Math.max(value, min), max);

const widthFactor = () =>
  clamp(Dimensions.get('window').width / BASE_WIDTH, MIN_FACTOR, MAX_FACTOR);

export const scale = (size: number): number =>
  PixelRatio.roundToNearestPixel(size * widthFactor());

export const moderateScale = (size: number, factor = 0.5): number =>
  PixelRatio.roundToNearestPixel(size + (scale(size) - size) * factor);
