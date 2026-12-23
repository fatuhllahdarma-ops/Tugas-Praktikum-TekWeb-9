import fallbackData from '../data/movies.json';
import { GENRE_LABELS } from './genres';

export const getLocalGenres = () =>
  (fallbackData.genres || []).map((genre) => ({
    id: genre.id,
    name: GENRE_LABELS[genre.id] || genre.name,
  }));

export const getLocalGenreMap = () => {
  const map = {};
  getLocalGenres().forEach((genre) => {
    map[genre.id] = genre.name;
  });
  return map;
};

export const getLocalMovies = () =>
  (fallbackData.movies || [])
    .map((movie) => ({
      ...movie,
      genre_ids: (movie.genres || []).map((genre) => genre.id),
    }))
    .filter((movie) => movie.poster_path);

export const getLocalMovieById = (id) =>
  getLocalMovies().find((movie) => String(movie.id) === String(id)) || null;
