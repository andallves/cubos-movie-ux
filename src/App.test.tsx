import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.tsx';
import { renderWithProviders } from './test/render';
import { movieQueryService } from './services/movieQueryService/movieQueryService';
import { Movie, MovieResponse } from './types/movie';

vi.mock('./services/movieQueryService/movieQueryService', () => ({
  movieQueryService: { getMovies: vi.fn(), searchMovies: vi.fn(), getMovieDetails: vi.fn() },
}));
vi.mock('./services/genreService/genreService', () => ({
  genreService: { getGenres: vi.fn(async () => ({ genres: [] })) },
}));
vi.mock('./services/movieFilterService/movieFilterService', () => ({
  movieFilterService: { searchMoviesFiltered: vi.fn() },
}));

const page = (titles: string[], current = 1, total = 3): MovieResponse => ({
  page: current,
  total_pages: total,
  total_results: titles.length,
  results: titles.map((title, i) => ({ id: i + current * 100, title, genre_ids: [], vote_average: 7, poster_path: null }) as unknown as Movie),
});

describe('<App />', () => {
  beforeEach(() => {
    vi.mocked(movieQueryService.getMovies).mockReset().mockImplementation(async (p = 1) => page([`Popular ${p}`], p));
    vi.mocked(movieQueryService.searchMovies).mockReset().mockImplementation(async (q, p = 1) => page([`${q} ${p}`], p));
  });

  it('carrega os filmes populares', async () => {
    renderWithProviders(<App />);
    expect(await screen.findByRole('link', { name: /Popular 1/ })).toBeInTheDocument();
  });

  it('busca a partir da página 1 e pagina dentro da busca', async () => {
    renderWithProviders(<App />);
    await screen.findByRole('link', { name: /Popular 1/ });
    await userEvent.click(screen.getByRole('button', { name: 'Página 2' }));
    await screen.findByRole('link', { name: /Popular 2/ });

    await userEvent.type(screen.getByRole('searchbox'), 'Duna{Enter}');
    expect(await screen.findByRole('link', { name: /Duna 1/ })).toBeInTheDocument();
    expect(movieQueryService.searchMovies).toHaveBeenLastCalledWith('Duna', 1);

    await userEvent.click(screen.getByRole('button', { name: 'Página 2' }));
    expect(await screen.findByRole('link', { name: /Duna 2/ })).toBeInTheDocument();
    expect(movieQueryService.searchMovies).toHaveBeenLastCalledWith('Duna', 2);
  });

  it('mostra uma mensagem quando a busca não encontra nada', async () => {
    vi.mocked(movieQueryService.searchMovies).mockResolvedValue(page([], 1, 0));
    renderWithProviders(<App />);
    await screen.findByRole('link', { name: /Popular 1/ });
    await userEvent.type(screen.getByRole('searchbox'), 'xyzxyz{Enter}');
    expect(await screen.findByText(/Nenhum filme encontrado/)).toBeInTheDocument();
  });

  it('avisa quando a API falha', async () => {
    vi.mocked(movieQueryService.getMovies).mockRejectedValue(new Error('offline'));
    renderWithProviders(<App />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Não foi possível carregar os filmes');
  });

  it('ignora a resposta de uma busca antiga que chega depois', async () => {
    let resolveSlow: (value: MovieResponse) => void = () => {};
    vi.mocked(movieQueryService.searchMovies).mockImplementation((q) =>
      q === 'lento' ? new Promise((resolve) => (resolveSlow = resolve)) : Promise.resolve(page([`${q} 1`])),
    );
    renderWithProviders(<App />);
    await screen.findByRole('link', { name: /Popular 1/ });
    const input = screen.getByRole('searchbox');
    await userEvent.type(input, 'lento{Enter}');
    await userEvent.clear(input);
    await userEvent.type(input, 'rapido{Enter}');
    await screen.findByRole('link', { name: /rapido 1/ });
    resolveSlow(page(['lento 1']));
    await waitFor(() => expect(screen.queryByRole('link', { name: /lento 1/ })).not.toBeInTheDocument());
  });
});
