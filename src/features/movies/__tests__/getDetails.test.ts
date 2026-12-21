import { apiClient } from '@/shared/api';
import { moviesApi } from '../api/moviesApi';

describe('moviesApi.getDetails', () => {
  it('asks TMDB for images and cast in the same request', async () => {
    const get = jest
      .spyOn(apiClient, 'get')
      .mockResolvedValue({ data: { id: 42 } });

    await moviesApi.getDetails(42, 'en');

    expect(get).toHaveBeenCalledWith('/movie/42', {
      params: expect.objectContaining({
        append_to_response: 'images,credits',
      }),
    });
  });
});
