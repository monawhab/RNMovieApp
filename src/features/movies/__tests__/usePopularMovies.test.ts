import type { MovieSummary, Paged } from '../api/types';
import { getNextPage } from '../hooks/usePopularMovies';

const movie = (id: number): MovieSummary => ({
  id,
  title: `Movie ${id}`,
  poster_path: null,
  backdrop_path: null,
  vote_average: 7,
  release_date: '',
});

const page = (
  n: number,
  total: number,
  ids: number[],
): Paged<MovieSummary> => ({
  page: n,
  total_pages: total,
  total_results: total * 20,
  results: ids.map(movie),
});

describe('getNextPage', () => {
  it('returns the next page while more exist', () => {
    expect(getNextPage(page(1, 3, []))).toBe(2);
  });

  it('stops at the last page', () => {
    expect(getNextPage(page(3, 3, []))).toBeUndefined();
  });
});
