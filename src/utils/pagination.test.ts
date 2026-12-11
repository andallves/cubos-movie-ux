import { describe, expect, it } from 'vitest';
import { TMDB_MAX_PAGES, clampTotalPages, getPaginationItems } from './pagination';

describe('getPaginationItems', () => {
  it('mostra todas as páginas quando são poucas', () => {
    expect(getPaginationItems(1, 2)).toEqual([1, 2]);
    expect(getPaginationItems(3, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('coloca reticências no fim quando está no começo', () => {
    expect(getPaginationItems(2, 50)).toEqual([1, 2, 3, 4, 5, 'ellipsis-end', 50]);
  });

  it('coloca reticências no começo quando está no fim', () => {
    expect(getPaginationItems(49, 50)).toEqual([1, 'ellipsis-start', 46, 47, 48, 49, 50]);
  });

  it('mostra a página atual com os vizinhos no meio', () => {
    expect(getPaginationItems(20, 50)).toEqual([1, 'ellipsis-start', 19, 20, 21, 'ellipsis-end', 50]);
  });

  it('no celular mostra menos números', () => {
    expect(getPaginationItems(20, 50, 0)).toEqual([1, 'ellipsis-start', 20, 'ellipsis-end', 50]);
  });

  it('nunca repete números nem passa do total', () => {
    for (let total = 1; total <= 30; total++) {
      for (let page = 1; page <= total; page++) {
        const numbers = getPaginationItems(page, total).filter((item) => typeof item === 'number');
        expect(new Set(numbers).size).toBe(numbers.length);
        expect(Math.max(...numbers)).toBe(total);
        expect(numbers).toContain(page);
      }
    }
  });
});

describe('clampTotalPages', () => {
  it('respeita o limite de páginas do TMDB e valores inválidos', () => {
    expect(clampTotalPages(48000)).toBe(TMDB_MAX_PAGES);
    expect(clampTotalPages(0)).toBe(1);
    expect(clampTotalPages(Number.NaN)).toBe(1);
  });
});
