import { describe, expect, it } from 'vitest';
import { mapMovieWithGenre } from './mapMovieWithGenre';
import { Movie } from '../types/movie';

const movie = (genre_ids: number[]) => ({ id: 1, title: 'Duna', genre_ids }) as Movie;

describe('mapMovieWithGenre', () => {
  it('troca ids por nomes e ignora ids desconhecidos', () => {
    const genres = [{ id: 28, name: 'Ação' }, { id: 878, name: 'Ficção científica' }];
    expect(mapMovieWithGenre([movie([878, 999, 28])], genres)[0].name_genres).toEqual(['Ficção científica', 'Ação']);
  });

  it('funciona antes dos gêneros carregarem', () => {
    expect(mapMovieWithGenre([movie([28])], [])[0].name_genres).toEqual([]);
  });
});
