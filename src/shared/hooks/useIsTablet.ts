import { useWindowDimensions } from 'react-native';

/** Android's standard tablet breakpoint (in dp). Phones in landscape cross it too. */
export const TABLET_MIN_WIDTH = 600;

export const isTabletWidth = (width: number): boolean =>
  width >= TABLET_MIN_WIDTH;

/** True when the screen is wide enough for a two-pane layout. Updates on rotation. */
export function useIsTablet(): boolean {
  const { width } = useWindowDimensions();
  return isTabletWidth(width);
}
