import { useWindowDimensions } from 'react-native';

/** Narrowest a movie card may get; wider screens (tablets, landscape) fit more columns. */
const MIN_CARD_WIDTH = 160;

/** How many grid columns fit the current screen width (at least 2). */
export function useGridColumns(): number {
  const { width } = useWindowDimensions();
  return Math.max(2, Math.floor(width / MIN_CARD_WIDTH));
}
