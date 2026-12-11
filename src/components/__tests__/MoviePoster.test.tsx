import { describe, expect, it } from 'vitest';
import { screen } from '@testing-library/react';
import { MoviePoster } from '../MoviePoster';
import { renderWithProviders } from '../../test/render';

describe('<MoviePoster />', () => {
  it('é um link acessível para a página do filme', () => {
    renderWithProviders(
      <MoviePoster id={438631} title="Duna" nameGenres={['Ficção científica', 'Aventura']} imageUrl="/p.jpg" porcentRating={78} />,
    );
    const link = screen.getByRole('link', { name: 'Duna, Ficção científica, Aventura, avaliação 78%' });
    expect(link).toHaveAttribute('href', '/movie/438631');
  });

  it('funciona mesmo sem pôster', () => {
    renderWithProviders(<MoviePoster id={1} title="Sem pôster" nameGenres={[]} imageUrl={null} porcentRating={0} />);
    expect(screen.getByRole('link', { name: 'Sem pôster, avaliação 0%' })).toBeInTheDocument();
  });
});
