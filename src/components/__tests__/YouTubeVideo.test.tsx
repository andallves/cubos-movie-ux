import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { YouTubeVideo } from '../Video';
import { videoQueryService } from '../../services/videoQueryService/videoQueryService';

vi.mock('../../services/videoQueryService/videoQueryService', () => ({
  videoQueryService: { getVideoById: vi.fn() },
}));

describe('<YouTubeVideo />', () => {

  it('busca o vídeo uma vez só e mostra o trailer', async () => {
    vi.mocked(videoQueryService.getVideoById).mockResolvedValue({
      id: 1,
      results: [{ key: 'abc123', site: 'YouTube', type: 'Trailer', official: true } as never],
    });
    render(<YouTubeVideo id={1} title="Trailer de Duna" />);
    const iframe = await screen.findByTitle('Trailer de Duna');
    expect(iframe).toHaveAttribute('src', expect.stringContaining('/embed/abc123'));
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(videoQueryService.getVideoById).toHaveBeenCalledTimes(1);
  });

  it('avisa quando o filme não tem trailer, sem iframe quebrado', async () => {
    vi.mocked(videoQueryService.getVideoById).mockResolvedValue({ id: 1, results: [] });
    render(<YouTubeVideo id={1} />);
    expect(await screen.findByText(/não tem trailer/)).toBeInTheDocument();
    expect(document.querySelector('iframe')).toBeNull();
  });

  it('mostra uma mensagem quando a busca falha', async () => {
    const failure = new Error('offline');
    vi.mocked(videoQueryService.getVideoById).mockImplementation(() => Promise.reject(failure));
    render(<YouTubeVideo id={1} />);
    expect(await screen.findByText(/Não foi possível carregar o trailer/)).toBeInTheDocument();
  });
});
