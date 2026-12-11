import { describe, expect, it, vi } from 'vitest';
import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Pagination } from '../Pagination';
import { renderWithProviders } from '../../test/render';

describe('<Pagination />', () => {
  it('marca a página atual e navega pelos números', async () => {
    const onChange = vi.fn();
    renderWithProviders(<Pagination currentPage={20} totalPages={50} handlePageChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Página 20' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Página 21' }));
    expect(onChange).toHaveBeenCalledWith(21);
  });

  it('desabilita "anterior" na primeira página e "próxima" na última', () => {
    const { rerender } = renderWithProviders(<Pagination currentPage={1} totalPages={5} handlePageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Página anterior' })).toBeDisabled();
    rerender(<></>);
    renderWithProviders(<Pagination currentPage={5} totalPages={5} handlePageChange={vi.fn()} />);
    expect(screen.getByRole('button', { name: 'Próxima página' })).toBeDisabled();
  });

  it('não aparece quando só existe uma página', () => {
    renderWithProviders(<Pagination currentPage={1} totalPages={1} handlePageChange={vi.fn()} />);
    expect(screen.queryByRole('navigation')).not.toBeInTheDocument();
  });

  it('não chama a troca ao clicar na página atual', async () => {
    const onChange = vi.fn();
    renderWithProviders(<Pagination currentPage={2} totalPages={3} handlePageChange={onChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Página 2' }));
    expect(onChange).not.toHaveBeenCalled();
  });
});
