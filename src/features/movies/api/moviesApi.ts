import { apiClient } from '@/shared/api';
import type { LanguageCode } from '@/shared/i18n';
import type { MovieDetails, MovieSummary, Paged } from './types';

/** Plain functions that call TMDB. No React here, so they're easy to test and reuse. */
export const moviesApi = {
  async getPopular(page: number): Promise<Paged<MovieSummary>> {
    const { data } = await apiClient.get<Paged<MovieSummary>>(
      '/movie/popular',
      {
        params: { page },
      },
    );
    return data;
  },

  /** Movies whose title matches `query`, page by page (same shape as popular). */
  async searchMovies(
    query: string,
    page: number,
  ): Promise<Paged<MovieSummary>> {
    const { data } = await apiClient.get<Paged<MovieSummary>>('/search/movie', {
      params: { query, page },
    });
    return data;
  },

  /** Details + images + cast in a single request (append_to_response). */
  async getDetails(
    movieId: number,
    language: LanguageCode,
  ): Promise<MovieDetails> {
    const { data } = await apiClient.get<MovieDetails>(`/movie/${movieId}`, {
      params: {
        append_to_response: 'images,credits',
        // Images in the app language, English, and language-less ones (most backdrops).
        include_image_language: `${language},en,null`,
      },
    });
    return data;
  },
};
