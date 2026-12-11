import {Video} from "../types/video.ts";

/** Escolhe o melhor vídeo do YouTube: trailer oficial, depois qualquer trailer, depois qualquer vídeo */
export function pickTrailer(videos: Video[]): Video | undefined {
    const youtube = videos.filter((video) => video.site === 'YouTube' && video.key);
    return (
        youtube.find((video) => video.type === 'Trailer' && video.official) ??
        youtube.find((video) => video.type === 'Trailer') ??
        youtube[0]
    );
}
