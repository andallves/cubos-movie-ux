import { MovieResponse } from "../../types/movie.ts";
import { IMovieFilterService } from "./IMovieFilterService.ts";
import { api } from "../../utils/api.ts";
import { QueryParams } from "../../types/queryParams.ts";
import { MovieLengthEnum } from "../../enums/movieLength.ts";
import { catalogService } from "../catalogService/catalogService.ts";

type DiscoverParams = Record<string, boolean | string | number>;

/** Faixas de duração em minutos */
const LENGTH_RANGES: Record<MovieLengthEnum, { gte?: number; lte?: number }> = {
    [MovieLengthEnum.todos]: {},
    [MovieLengthEnum.curta]: { lte: 59 },
    [MovieLengthEnum.media]: { gte: 60, lte: 120 },
    [MovieLengthEnum.longa]: { gte: 121 },
};

/** Popularidade é dada em % (como no gráfico do pôster); a API usa nota de 0 a 10 */
const HIGH_POPULARITY = 80;

/**
 * Converte os filtros da tela nos parâmetros do /discover/movie do TMDB.
 * Função pura: diretores e atores já chegam como ids de pessoa.
 */
export function buildDiscoverParams(
    query: QueryParams,
    page = 1,
    people: { directorIds?: number[]; actorIds?: number[] } = {},
): DiscoverParams {
    const params: DiscoverParams = { page, include_adult: false, language: "pt-BR" };

    if (query.genre) params.with_genres = query.genre;

    if (query.certification) {
        params.certification_country = query.certification_country ?? "BR";
        params.certification = query.certification;
    }

    if (query.startYear) params["primary_release_date.gte"] = `${query.startYear}-01-01`;
    if (query.endYear) params["primary_release_date.lte"] = `${query.endYear}-12-31`;

    const length = LENGTH_RANGES[Number(query.length ?? 0) as MovieLengthEnum] ?? {};
    if (length.gte !== undefined) params["with_runtime.gte"] = length.gte;
    if (length.lte !== undefined) params["with_runtime.lte"] = length.lte;

    // nota mínima e popularidade se combinam: vale o limite mais restritivo
    let minVote = query.minRating ? Number(query.minRating) : undefined;
    let maxVote: number | undefined;
    if (query.popularity) {
        const percent = Number(query.popularity);
        if (percent >= HIGH_POPULARITY) {
            minVote = Math.max(minVote ?? 0, HIGH_POPULARITY / 10);
        } else {
            maxVote = Math.min(percent / 10, 10);
        }
    }
    if (minVote !== undefined) {
        params["vote_average.gte"] = minVote;
        // sem um mínimo de votos, filmes com 1 voto 10 dominam o resultado
        params["vote_count.gte"] = 50;
    }
    if (maxVote !== undefined) params["vote_average.lte"] = maxVote;

    if (query.originalLanguage) params.with_original_language = query.originalLanguage;
    if (people.directorIds?.length) params.with_crew = people.directorIds.join("|");
    if (people.actorIds?.length) params.with_cast = people.actorIds.join("|");

    if (query.streaming) {
        params.with_watch_providers = query.streaming;
        params.watch_region = query.region ?? "BR";
    }
    if (query.country) params.with_origin_country = query.country;
    if (query.sortBy) params.sort_by = query.sortBy;

    return params;
}

const emptyResponse = (page: number): MovieResponse => ({ page, results: [], total_pages: 0, total_results: 0 });

export const movieFilterService: IMovieFilterService = {
    async searchMoviesFiltered(query: QueryParams, page = 1): Promise<MovieResponse> {
        // A API filtra pessoas por id; o usuário digita o nome
        const [directorIds, actorIds] = await Promise.all([
            query.director ? catalogService.findPersonIds(query.director) : Promise.resolve(undefined),
            query.actor ? catalogService.findPersonIds(query.actor) : Promise.resolve(undefined),
        ]);

        // nome digitado sem nenhuma pessoa correspondente: não há filmes
        if ((query.director && !directorIds?.length) || (query.actor && !actorIds?.length)) {
            return emptyResponse(page);
        }

        const params = buildDiscoverParams(query, page, { directorIds, actorIds });
        const response = await api.get<MovieResponse>("/discover/movie", { params });
        return response.data;
    },
};
