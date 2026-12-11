import {useEffect, useState} from "react";
import {Video} from "../../types/video.ts";
import {videoQueryService} from "../../services/videoQueryService/videoQueryService.ts";
import {pickTrailer} from "../../utils/video.ts";

type YouTubeVideoProps = {
    id: number;
    title?: string;
}

type State = { status: 'loading' } | { status: 'ready'; video?: Video } | { status: 'error' };

export const YouTubeVideo = ({ id, title = 'Trailer do filme' }: YouTubeVideoProps) => {
    const [state, setState] = useState<State>({ status: 'loading' });

    // busca só quando o filme muda (antes o efeito rodava a cada render, em loop)
    useEffect(() => {
        let active = true;
        setState({ status: 'loading' });
        videoQueryService.getVideoById(id)
            .then((data) => active && setState({ status: 'ready', video: pickTrailer(data.results) }))
            .catch(() => active && setState({ status: 'error' }));
        return () => {
            active = false;
        };
    }, [id]);

    if (state.status === 'loading') return <p>Carregando trailer…</p>;
    if (state.status === 'error') return <p>Não foi possível carregar o trailer agora.</p>;
    if (!state.video) return <p>Este filme ainda não tem trailer disponível.</p>;

    return (
        <iframe
            width="100%"
            height="450"
            src={`https://www.youtube-nocookie.com/embed/${state.video.key}`}
            title={title}
            loading="lazy"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
        ></iframe>
    );
};
