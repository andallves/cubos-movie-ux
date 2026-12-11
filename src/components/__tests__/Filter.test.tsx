import { beforeEach, describe, expect, it, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Filter } from '../Filter';
import { renderWithProviders } from '../../test/render';
import { MovieLengthEnum } from '../../enums/movieLength';

vi.mock('../../services/genreService/genreService', () => ({
  genreService: { getGenres: vi.fn(async () => ({ genres: [{ id: 28, name: 'Ação' }] })) },
}));
vi.mock('../../services/catalogService/catalogService', () => ({
  catalogService: {
    getWatchProviders: vi.fn(async () => [{ id: '8', name: 'Netflix' }]),
    getCountries: vi.fn(async () => [{ id: 'BR', name: 'Brasil' }]),
  },
}));

describe('<Filter />', () => {
  let onFilter: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    onFilter = vi.fn();
  });

  it('usa o que foi escolhido pelo teclado, sem depender do mouse', async () => {
    renderWithProviders(<Filter handleFilter={onFilter} isLoading={false} />);
    await waitFor(() => expect(screen.getByRole('option', { name: 'Ação' })).toBeInTheDocument());

    await userEvent.selectOptions(screen.getByLabelText('Gênero'), '28');
    await userEvent.selectOptions(screen.getByLabelText('Duração'), String(MovieLengthEnum.longa));
    await userEvent.selectOptions(screen.getByLabelText('Plataforma de streaming'), '8');
    await userEvent.type(screen.getByLabelText('Diretor'), '  Greta Gerwig ');
    await userEvent.click(screen.getByRole('button', { name: 'Aplicar filtros' }));

    expect(onFilter).toHaveBeenCalledWith(
      expect.objectContaining({ genre: '28', length: MovieLengthEnum.longa, streaming: '8', director: 'Greta Gerwig' }),
    );
  });

  it('não deixa o ano final ficar antes do inicial', async () => {
    renderWithProviders(<Filter handleFilter={onFilter} isLoading={false} />);
    await userEvent.selectOptions(screen.getByLabelText('Ano final'), '2000');
    await userEvent.selectOptions(screen.getByLabelText('Ano inicial'), '2010');
    expect(screen.getByLabelText('Ano final')).toHaveValue('2010');
    expect(screen.queryByRole('option', { name: '2005' })).toBeInTheDocument();
  });

  it('limpa os filtros', async () => {
    const onReset = vi.fn();
    renderWithProviders(<Filter handleFilter={onFilter} handleReset={onReset} isLoading={false} />);
    await userEvent.selectOptions(screen.getByLabelText('Duração'), String(MovieLengthEnum.curta));
    await userEvent.click(screen.getByRole('button', { name: 'Limpar filtros' }));
    expect(screen.getByLabelText('Duração')).toHaveValue(String(MovieLengthEnum.todos));
    expect(onReset).toHaveBeenCalled();
  });

  it('bloqueia o envio enquanto carrega', () => {
    renderWithProviders(<Filter handleFilter={onFilter} isLoading={true} />);
    expect(screen.getByRole('button', { name: /Limpar filtros/ })).toBeDisabled();
  });
});
