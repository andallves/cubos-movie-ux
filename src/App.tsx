import {SearchInput} from "./components/SearchInput";
import {MovieList} from "./components/MovieList";
import {useCallback, useEffect, useRef, useState} from "react";
import {Movie} from "./types/movie.ts";
import {Genre} from "./types/genre.ts";
import {genreService} from "./services/genreService/genreService.ts";
import {mapMovieWithGenre} from "./utils/mapMovieWithGenre.ts";
import {ListMode, fetchMovies} from "./services/movieListService.ts";
import {Pagination} from "./types/pagination.ts";
import {QueryParams} from "./types/queryParams.ts";
import {clampTotalPages} from "./utils/pagination.ts";
import {StatusMessage} from "./App.styles.ts";

function App() {
    const [movies, setMovies] = useState<Movie[]>([]);
    const [genres, setGenres] = useState<Genre[]>([]);
    const [mode, setMode] = useState<ListMode>({ type: 'popular' });
    const [pagination, setPagination] = useState<Pagination>({ page: 1, total_pages: 1 });
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const requestId = useRef(0);

    // os gêneros não mudam: carrega uma vez só
    useEffect(() => {
        genreService.getGenres()
            .then((data) => setGenres(data.genres))
            .catch(() => setGenres([]));
    }, []);

    const load = useCallback(async (currentMode: ListMode, page: number) => {
        // respostas antigas (de uma busca já substituída) são ignoradas
        const id = ++requestId.current;
        setIsLoading(true);
        setError(null);
        try {
            const data = await fetchMovies(currentMode, page);
            if (id !== requestId.current) return;
            setMovies(data.results);
            setPagination({ page: data.page || page, total_pages: clampTotalPages(data.total_pages) });
        } catch {
            if (id !== requestId.current) return;
            setMovies([]);
            setError('Não foi possível carregar os filmes. Verifique sua conexão e tente de novo.');
        } finally {
            if (id === requestId.current) setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        load(mode, pagination.page);
    }, [mode, pagination.page, load]);

    // nova busca ou novo filtro sempre começa da página 1
    const changeMode = (next: ListMode) => {
        setMode(next);
        setPagination((current) => ({ ...current, page: 1 }));
    };

    const handleSearchMovies = (query: string) =>
        changeMode(query ? { type: 'search', query } : { type: 'popular' });

    const handleFilteredMovies = (params: QueryParams) => changeMode({ type: 'filter', params });

    const handlePagination = (page: number) => {
        setPagination((current) => ({ ...current, page }));
        window.scrollTo?.({ top: 0, behavior: 'smooth' });
    };

    const moviesWithGenres = mapMovieWithGenre(movies, genres);
    const isEmpty = !isLoading && !error && moviesWithGenres.length === 0;

    return (
        <>
            <SearchInput
                isLoading={isLoading}
                handleSearch={handleSearchMovies}
                handleFilter={handleFilteredMovies}
                handleResetFilter={() => changeMode({ type: 'popular' })}
            />

            {error && <StatusMessage role="alert">{error}</StatusMessage>}

            {isEmpty ? (
                <StatusMessage role="status">Nenhum filme encontrado. Tente outro título ou ajuste os filtros.</StatusMessage>
            ) : (
                !error && (
                    <MovieList
                        movies={moviesWithGenres}
                        pagination={pagination}
                        handlePagination={handlePagination}
                        isLoading={isLoading} />
                )
            )}
        </>
    );
}

export default App;
