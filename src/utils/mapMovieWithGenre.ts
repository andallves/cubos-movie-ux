import {Movie} from "../types/movie.ts";
import {Genre} from "../types/genre.ts";

/** Troca os ids de gênero pelos nomes; ids desconhecidos são ignorados */
export const mapMovieWithGenre = (movies: Movie[], genres: Genre[]): Movie[] => {
    const names = new Map(genres.map((genre) => [genre.id, genre.name]));
    return movies.map((movie) => ({
        ...movie,
        name_genres: (movie.genre_ids ?? [])
            .map((id) => names.get(id))
            .filter((name): name is string => Boolean(name)),
    }));
};
