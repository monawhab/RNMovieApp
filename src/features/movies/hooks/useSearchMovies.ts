import { useInfiniteQuery } from '@tanstack/react-query';
import { getCurrentLanguage } from '@/shared/i18n';
import { moviesApi } from '../api/moviesApi';
import { movieKeys } from '../api/queryKeys';
import { getNextPage } from './usePopularMovies';

/** Paged search results for `query`. Does nothing while the query is empty. */
export function useSearchMovies(query: string) {
  const language = getCurrentLanguage();

  return useInfiniteQuery({
    queryKey: movieKeys.search(query, language),
    queryFn: ({ pageParam }) => moviesApi.searchMovies(query, pageParam),
    initialPageParam: 1,
    getNextPageParam: getNextPage,
    select: data => data.pages.flatMap(page => page.results), // all pages as one list
    enabled: query.length > 0,
  });
}
