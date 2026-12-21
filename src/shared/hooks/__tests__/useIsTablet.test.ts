import { isTabletWidth } from '../useIsTablet';

describe('isTabletWidth', () => {
  it('is false for a phone in portrait', () => {
    expect(isTabletWidth(411)).toBe(false);
  });

  it('is true from 600dp (tablets, phones in landscape)', () => {
    expect(isTabletWidth(600)).toBe(true);
    expect(isTabletWidth(800)).toBe(true);
  });
});
