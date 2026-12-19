import { formatDate } from '../formatDate';

describe('formatDate', () => {
  it('formats a TMDB date for the current language', () => {
    expect(formatDate('2024-03-01')).toBe('March 1, 2024');
  });

  it('returns null for an empty date', () => {
    expect(formatDate('')).toBeNull();
  });
});
