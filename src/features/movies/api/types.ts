/** Shapes of the TMDB responses we use (only the fields the app needs). */

export type Paged<T> = {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
};

export type MovieSummary = {
  id: number;
  title: string;
  poster_path: string | null;
  backdrop_path: string | null;
  vote_average: number;
  release_date: string; // "YYYY-MM-DD", can be ""
};

export type Genre = { id: number; name: string };

export type TmdbImage = {
  file_path: string;
  width: number;
  height: number;
  aspect_ratio: number;
  iso_639_1: string | null;
};

/** One actor from TMDB credits. `profile_path` is null when TMDB has no photo. */
export type CastMember = {
  id: number;
  name: string;
  character: string;
  profile_path: string | null;
};

export type MovieDetails = MovieSummary & {
  overview: string;
  genres: Genre[];
  runtime: number | null;
  tagline: string | null;
  images?: {
    backdrops: TmdbImage[];
    posters: TmdbImage[];
  };
  credits?: {
    cast: CastMember[];
  };
};
