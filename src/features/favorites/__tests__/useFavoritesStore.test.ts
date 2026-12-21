import type { MovieSummary } from '@/features/movies/api/types';
import { storage, StorageKeys } from '@/shared/storage';
import { useFavoritesStore } from '../store/useFavoritesStore';

const movie = (id: number): MovieSummary => ({
  id,
  title: `Movie ${id}`,
  poster_path: null,
  backdrop_path: null,
  vote_average: 7,
  release_date: '',
});

describe('useFavoritesStore', () => {
  beforeEach(() => useFavoritesStore.setState({ favorites: [] }));

  it('adds a movie, newest first', () => {
    const { toggle } = useFavoritesStore.getState();
    toggle(movie(1));
    toggle(movie(2));

    const { favorites, isFavorite } = useFavoritesStore.getState();
    expect(favorites.map(m => m.id)).toEqual([2, 1]);
    expect(isFavorite(1)).toBe(true);
  });

  it('removes a movie when toggled again', () => {
    const { toggle } = useFavoritesStore.getState();
    toggle(movie(1));
    toggle(movie(1));

    expect(useFavoritesStore.getState().isFavorite(1)).toBe(false);
  });

  it('saves favorites to MMKV', () => {
    useFavoritesStore.getState().toggle(movie(3));

    const saved = JSON.parse(storage.getString(StorageKeys.favorites) ?? '{}');
    expect(saved.state.favorites[0].id).toBe(3);
  });
});
