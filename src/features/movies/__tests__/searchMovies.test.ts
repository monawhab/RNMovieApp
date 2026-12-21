import { apiClient } from '@/shared/api';
import { moviesApi } from '../api/moviesApi';

describe('moviesApi.searchMovies', () => {
  it('calls TMDB /search/movie with the query and page', async () => {
    const results = { page: 2, results: [], total_pages: 3, total_results: 50 };
    const get = jest
      .spyOn(apiClient, 'get')
      .mockResolvedValue({ data: results });

    const data = await moviesApi.searchMovies('dune', 2);

    expect(get).toHaveBeenCalledWith('/search/movie', {
      params: { query: 'dune', page: 2 },
    });
    expect(data).toBe(results);
  });
});
