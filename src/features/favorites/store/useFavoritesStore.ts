import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { StorageKeys, zustandStorage } from '@/shared/storage';
import type { MovieSummary } from '@/features/movies/api/types';

type FavoritesState = {
  /** Saved movies, newest first. We keep the card fields so the list works without a request. */
  favorites: MovieSummary[];
  /** Adds the movie if it isn't saved yet, removes it if it is. */
  toggle: (movie: MovieSummary) => void;
  isFavorite: (movieId: number) => boolean;
};

/**
 * Favorites, shared by every screen (card, details, favorites list) and saved in MMKV.
 * `persist` writes the store to storage on every change and reads it back on app start.
 */
export const useFavoritesStore = create<FavoritesState>()(
  persist(
    (set, get) => ({
      favorites: [],

      toggle: movie =>
        set(state => ({
          favorites: get().isFavorite(movie.id)
            ? state.favorites.filter(item => item.id !== movie.id)
            : [toSummary(movie), ...state.favorites],
        })),

      isFavorite: movieId => get().favorites.some(item => item.id === movieId),
    }),
    {
      name: StorageKeys.favorites,
      storage: createJSONStorage(() => zustandStorage),
      // Save only the data; functions are re-created by the store.
      partialize: state => ({ favorites: state.favorites }),
    },
  ),
);

/** The details screen passes a bigger object; keep only what a card needs. */
function toSummary(movie: MovieSummary): MovieSummary {
  return {
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    backdrop_path: movie.backdrop_path,
    vote_average: movie.vote_average,
    release_date: movie.release_date,
  };
}
