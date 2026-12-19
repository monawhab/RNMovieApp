import { useInfiniteQuery } from '@tanstack/react-query';
import { getCurrentLanguage } from '@/shared/i18n';
import { moviesApi } from '../api/moviesApi';
import { movieKeys } from '../api/queryKeys';
import type { MovieSummary, Paged } from '../api/types';

/** Next page number, or undefined when there are no more pages (stops infinite scroll). */
export function getNextPage(lastPage: Paged<MovieSummary>): number | undefined {
  return lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined;
}

/** Paged popular movies for the Home list (infinite scroll + pull-to-refresh). */
export function usePopularMovies() {
  const language = getCurrentLanguage();

  return useInfiniteQuery({
    queryKey: movieKeys.popular(language),
    queryFn: ({ pageParam }) => moviesApi.getPopular(pageParam),
    initialPageParam: 1,
    getNextPageParam: getNextPage,
    select: data => data.pages.flatMap(page => page.results), // all pages as one list
  });
}
