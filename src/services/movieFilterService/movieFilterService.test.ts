import { beforeEach, describe, expect, it, vi } from 'vitest';
import { buildDiscoverParams, movieFilterService } from './movieFilterService';
import { MovieLengthEnum } from '../../enums/movieLength';
import { api } from '../../utils/api';
import { catalogService } from '../catalogService/catalogService';

vi.mock('../../utils/api', () => ({ api: { get: vi.fn() } }));
vi.mock('../catalogService/catalogService', () => ({ catalogService: { findPersonIds: vi.fn() } }));

describe('buildDiscoverParams', () => {
  it('não envia nada além do básico quando não há filtros', () => {
    expect(buildDiscoverParams({}, 2)).toEqual({ page: 2, include_adult: false, language: 'pt-BR' });
  });

  it.each([
    [MovieLengthEnum.curta, { 'with_runtime.lte': 59 }],
    [MovieLengthEnum.media, { 'with_runtime.gte': 60, 'with_runtime.lte': 120 }],
    [MovieLengthEnum.longa, { 'with_runtime.gte': 121 }],
  ])('converte a duração %s na faixa certa', (length, expected) => {
    const params = buildDiscoverParams({ length });
    expect(params).toMatchObject(expected);
    if (length === MovieLengthEnum.curta) expect(params).not.toHaveProperty('with_runtime.gte');
    if (length === MovieLengthEnum.longa) expect(params).not.toHaveProperty('with_runtime.lte');
  });

  it('popularidade alta vira nota mínima 8 e não apaga uma nota mínima maior', () => {
    expect(buildDiscoverParams({ popularity: '80' })['vote_average.gte']).toBe(8);
    expect(buildDiscoverParams({ popularity: '80', minRating: '9' })['vote_average.gte']).toBe(9);
  });

  it('popularidade baixa limita a nota máxima e mantém a mínima', () => {
    const params = buildDiscoverParams({ popularity: '79', minRating: '5' });
    expect(params['vote_average.lte']).toBe(7.9);
    expect(params['vote_average.gte']).toBe(5);
  });

  it('não manda strings vazias para a API', () => {
    const params = buildDiscoverParams({ length: MovieLengthEnum.todos, popularity: '', genre: '' });
    expect(Object.values(params)).not.toContain('');
  });

  it('monta anos, classificação, streaming e pessoas', () => {
    const params = buildDiscoverParams(
      { startYear: '1990', endYear: '1999', certification: '14', streaming: '8', country: 'BR', sortBy: 'vote_count.desc' },
      1,
      { directorIds: [1, 2], actorIds: [3] },
    );
    expect(params).toMatchObject({
      'primary_release_date.gte': '1990-01-01',
      'primary_release_date.lte': '1999-12-31',
      certification: '14',
      certification_country: 'BR',
      with_watch_providers: '8',
      watch_region: 'BR',
      with_origin_country: 'BR',
      with_crew: '1|2',
      with_cast: '3',
      sort_by: 'vote_count.desc',
    });
  });
});

describe('movieFilterService.searchMoviesFiltered', () => {
  beforeEach(() => {
    vi.mocked(api.get).mockReset().mockResolvedValue({ data: { page: 1, results: [], total_pages: 1, total_results: 0 } });
    vi.mocked(catalogService.findPersonIds).mockReset();
  });

  it('procura o diretor pelo nome e filtra pelo id dele', async () => {
    vi.mocked(catalogService.findPersonIds).mockResolvedValue([138]);
    await movieFilterService.searchMoviesFiltered({ director: 'Quentin Tarantino' }, 1);
    expect(catalogService.findPersonIds).toHaveBeenCalledWith('Quentin Tarantino');
    expect(api.get).toHaveBeenCalledWith('/discover/movie', { params: expect.objectContaining({ with_crew: '138' }) });
  });

  it('devolve lista vazia sem chamar o discover quando a pessoa não existe', async () => {
    vi.mocked(catalogService.findPersonIds).mockResolvedValue([]);
    const result = await movieFilterService.searchMoviesFiltered({ actor: 'Ninguém Conhecido' }, 3);
    expect(result).toEqual({ page: 3, results: [], total_pages: 0, total_results: 0 });
    expect(api.get).not.toHaveBeenCalled();
  });
});
