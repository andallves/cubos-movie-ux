import {ContainerPoster, ContainerTitle, PosterGender, PosterTitle, RatingContainer} from "./styles.ts";
import {useState} from "react";
import {PieRating} from "../PieRating";
import {Link} from "react-router-dom";
import {imageUrl} from "../../utils/api.ts";
import fallbackPoster from '../../assets/backgropund-krists-luhaers-unsplash.png';

type MoviePosterProps = {
    id: number;
    title: string;
    nameGenres: Array<string>;
    imageUrl: string | null;
    porcentRating: number;
}

export const MoviePoster = ({ id, title, nameGenres, imageUrl: posterPath, porcentRating }: MoviePosterProps) => {
    const [showDetails, setShowDetails] = useState<boolean>(false);
    const genres = nameGenres.join(', ');

    return (
        <ContainerPoster
            as={Link}
            to={`/movie/${id}`}
            aria-label={`${title}${genres ? `, ${genres}` : ''}, avaliação ${porcentRating}%`}
            $imageUrl={imageUrl(posterPath) ?? fallbackPoster}
            onMouseEnter={() => setShowDetails(true)}
            onMouseLeave={() => setShowDetails(false)}
            onFocus={() => setShowDetails(true)}
            onBlur={() => setShowDetails(false)}
            style={{ textDecoration: 'none' }}
        >
            {showDetails && (
                <RatingContainer aria-hidden="true">
                    <PieRating colour={'#FFE000'} percentage={porcentRating}></PieRating>
                </RatingContainer>
            )}

            <ContainerTitle aria-hidden="true">
                <PosterTitle>{title}</PosterTitle>
                {showDetails && genres && <PosterGender>{genres}</PosterGender>}
            </ContainerTitle>
        </ContainerPoster>
    );
};
