import {FormEvent, useEffect, useState} from "react";
import {Commet} from "react-loading-indicators";
import {genreService} from "../../services/genreService/genreService.ts";
import {catalogService} from "../../services/catalogService/catalogService.ts";
import {ButtonFilter, ButtonReset, Form, FormContainer} from "./styles.ts";
import {MovieLengthEnum} from "../../enums/movieLength.ts";
import {INITIAL_FILTERS} from "../../utils/filters.ts";
import {
    classificationMovies,
    languagesMovies,
    orderingMovies,
    popularityMovies,
    ratingMovies,
} from "../../utils/filter-input-values.ts";
import {QueryParams} from "../../types/queryParams.ts";
import {SelectorValuesOptions} from "../../types/filter.ts";
import {YearRangeSelector} from "./components/YearRangeSelector";
import {LengthSelector} from "./components/LengthSelector";
import {Selector} from "./components/Selector";
import {MemberMovieInput} from "./components/MemberMovieInput";
import {SortBySelector} from "./components/SortBySelector";

interface FilterProps {
    handleFilter: (query: QueryParams) => void;
    handleReset?: () => void;
    isLoading: boolean;
}

/** Carrega uma lista da API sem derrubar o formulário se ela falhar */
function useOptions(load: () => Promise<SelectorValuesOptions[]>) {
    const [options, setOptions] = useState<SelectorValuesOptions[]>([]);
    useEffect(() => {
        let active = true;
        load()
            .then((data) => active && setOptions(data))
            .catch(() => active && setOptions([]));
        return () => {
            active = false;
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    return options;
}

export const Filter = ({ handleFilter, handleReset, isLoading }: FilterProps) => {
    const [filters, setFilters] = useState<QueryParams>(INITIAL_FILTERS);

    const genres = useOptions(async () => (await genreService.getGenres()).genres);
    const providers = useOptions(() => catalogService.getWatchProviders());
    const countries = useOptions(() => catalogService.getCountries());

    const set = <K extends keyof QueryParams>(key: K) => (value: QueryParams[K]) =>
        setFilters((current) => ({ ...current, [key]: value }));

    const handleSubmit = (event: FormEvent) => {
        event.preventDefault();
        handleFilter({
            ...filters,
            director: filters.director?.trim(),
            actor: filters.actor?.trim(),
        });
    };

    const reset = () => {
        setFilters(INITIAL_FILTERS);
        handleReset?.();
    };

    return (
        <Form onSubmit={handleSubmit} aria-label="Filtros de filmes">
            <FormContainer>
                <Selector label="Gênero" value={filters.genre ?? ""} options={genres}
                    placeholder="Todos" onChange={set("genre")} />

                <Selector label="Classificação etária" value={filters.certification ?? ""} options={classificationMovies}
                    placeholder="Todas" onChange={set("certification")} />

                <YearRangeSelector label="Ano de lançamento" startYear={filters.startYear ?? ""} endYear={filters.endYear ?? ""}
                    onChange={(startYear, endYear) => setFilters((current) => ({ ...current, startYear, endYear }))} />

                <Selector label="Avaliação mínima" value={filters.minRating ?? ""} options={ratingMovies}
                    placeholder="Qualquer" onChange={set("minRating")} />

                <LengthSelector label="Duração" value={filters.length ?? MovieLengthEnum.todos} onChange={set("length")} />

                <Selector label="Idioma original" value={filters.originalLanguage ?? ""} options={languagesMovies}
                    placeholder="Todos" onChange={set("originalLanguage")} />

                <Selector label="Popularidade" value={filters.popularity ?? ""} options={popularityMovies}
                    placeholder="Todas" onChange={set("popularity")} />

                <MemberMovieInput label="Diretor" value={filters.director ?? ""} placeholder="Nome do diretor"
                    onChange={set("director")} />

                <MemberMovieInput label="Ator ou atriz" value={filters.actor ?? ""} placeholder="Nome de alguém do elenco"
                    onChange={set("actor")} />

                <Selector label="Plataforma de streaming" value={filters.streaming ?? ""} options={providers}
                    placeholder="Todas" onChange={set("streaming")} />

                <Selector label="País de origem" value={filters.country ?? ""} options={countries}
                    placeholder="Todos" onChange={set("country")} />

                <SortBySelector label="Ordenar por" value={filters.sortBy ?? "popularity.desc"} options={orderingMovies}
                    onChange={set("sortBy")} />
            </FormContainer>

            <ButtonFilter $isLoading={isLoading} disabled={isLoading} type="submit" aria-busy={isLoading}>
                {isLoading ? <Commet color="rgba(183, 68, 247, 0.08)" /> : <span>Aplicar filtros</span>}
            </ButtonFilter>
            <ButtonReset type="button" onClick={reset} disabled={isLoading}>Limpar filtros</ButtonReset>
        </Form>
    );
};
