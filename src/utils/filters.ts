import {QueryParams} from "../types/queryParams.ts";
import {MovieLengthEnum} from "../enums/movieLength.ts";

/** Estado inicial (e de "Limpar filtros") do formulário de filtros */
export const INITIAL_FILTERS: QueryParams = {
    genre: "",
    certification: "",
    startYear: "",
    endYear: "",
    minRating: "",
    length: MovieLengthEnum.todos,
    originalLanguage: "",
    popularity: "",
    director: "",
    actor: "",
    streaming: "",
    country: "",
    sortBy: "popularity.desc",
};
