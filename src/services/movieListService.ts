import {MovieResponse} from "../types/movie.ts";
import {QueryParams} from "../types/queryParams.ts";
import {movieQueryService} from "./movieQueryService/movieQueryService.ts";
import {movieFilterService} from "./movieFilterService/movieFilterService.ts";

/** O que está sendo listado: populares, uma busca por texto ou os filtros */
export type ListMode =
    | { type: 'popular' }
    | { type: 'search'; query: string }
    | { type: 'filter'; params: QueryParams };

export function fetchMovies(mode: ListMode, page: number): Promise<MovieResponse> {
    switch (mode.type) {
        case 'search':
            return movieQueryService.searchMovies(mode.query, page);
        case 'filter':
            return movieFilterService.searchMoviesFiltered(mode.params, page);
        default:
            return movieQueryService.getMovies(page);
    }
}
