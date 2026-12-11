import { describe, expect, it } from 'vitest';
import { pickTrailer } from './video';
import { Video } from '../types/video';

const video = (over: Partial<Video>): Video =>
  ({ key: 'k', site: 'YouTube', type: 'Teaser', official: false, ...over }) as Video;

describe('pickTrailer', () => {
  it('prefere o trailer oficial do YouTube', () => {
    const list = [video({ key: 'teaser' }), video({ key: 'fan', type: 'Trailer' }), video({ key: 'ok', type: 'Trailer', official: true })];
    expect(pickTrailer(list)?.key).toBe('ok');
  });

  it('ignora vídeos fora do YouTube', () => {
    expect(pickTrailer([video({ key: 'v', site: 'Vimeo', type: 'Trailer' })])).toBeUndefined();
  });

  it('usa qualquer vídeo do YouTube quando não há trailer', () => {
    expect(pickTrailer([video({ key: 'teaser' })])?.key).toBe('teaser');
  });
});
