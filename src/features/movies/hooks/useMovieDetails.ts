import { useQuery } from '@tanstack/react-query';
import { getCurrentLanguage } from '@/shared/i18n';
import { moviesApi } from '../api/moviesApi';
import { movieKeys } from '../api/queryKeys';

export function useMovieDetails(movieId: number) {
  const language = getCurrentLanguage();

  return useQuery({
    queryKey: movieKeys.details(movieId, language),
    queryFn: () => moviesApi.getDetails(movieId, language),
  });
}
