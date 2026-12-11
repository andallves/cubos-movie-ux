import { describe, expect, it } from 'vitest';
import { movieCustomDataService as format } from './movieCustomDataService';

describe('movieCustomDataService', () => {
  it('formata a data no padrão brasileiro e trata data vazia', () => {
    expect(format.formatData('2024-03-01')).toBe('01/03/2024');
    expect(format.formatData('')).toBe('Não informada');
  });

  it('formata a duração', () => {
    expect(format.formatTime(155)).toBe('2h 35m');
    expect(format.formatTime(45)).toBe('45m');
    expect(format.formatTime(0)).toBe('Não informada');
  });

  it('formata valores grandes, inclusive prejuízo', () => {
    expect(format.formatNumber(165_000_000)).toBe('$165.00M');
    expect(format.formatNumber(1_500_000_000)).toBe('$1.50B');
    expect(format.formatNumber(-20_000_000)).toBe('-$20.00M');
    expect(format.formatNumber(0)).toBe('Não informado');
  });

  it('converte a nota em porcentagem entre 0 e 100', () => {
    expect(format.formatPorcentageMovieRating(7.84)).toBe(78);
    expect(format.formatPorcentageMovieRating(Number.NaN)).toBe(0);
  });

  it('traduz a situação do filme', () => {
    expect(format.formatStatusToPortugues('Released')).toBe('Lançado');
    expect(format.formatStatusToPortugues('Unknown')).toBe('Unknown');
  });
});
