import {Button, PaginationContainer, Text} from "./styles.ts";
import {ArrowIcon} from "../ArrowIcon";
import {useEffect, useState} from "react";
import {clampTotalPages, getPaginationItems} from "../../utils/pagination.ts";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    handlePageChange: (page: number) => void,
}

const MOBILE_QUERY = '(max-width: 768px)';

const isMobileScreen = () =>
    typeof window !== 'undefined' && typeof window.matchMedia === 'function' && window.matchMedia(MOBILE_QUERY).matches;

export const Pagination = ({ currentPage, totalPages, handlePageChange }: PaginationProps) => {
    const [isMobile, setIsMobile] = useState(isMobileScreen);

    useEffect(() => {
        const handleResize = () => setIsMobile(isMobileScreen());
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const total = clampTotalPages(totalPages);
    if (total <= 1) return null;

    const goTo = (page: number) => {
        if (page < 1 || page > total || page === currentPage) return;
        handlePageChange(page);
    };

    return (
        <PaginationContainer as="nav" aria-label="Paginação">
            <Button
                type="button"
                onClick={() => goTo(currentPage - 1)}
                disabled={currentPage <= 1}
                aria-label="Página anterior"
            >
                <ArrowIcon $active={currentPage <= 1} />
            </Button>

            {getPaginationItems(currentPage, total, isMobile ? 0 : 1).map((item) =>
                typeof item === 'number' ? (
                    <Button
                        type="button"
                        key={item}
                        onClick={() => goTo(item)}
                        $active={item === currentPage}
                        aria-current={item === currentPage ? 'page' : undefined}
                        aria-label={`Página ${item}`}
                        style={{ fontWeight: item === currentPage ? 'bold' : 'normal' }}
                    >
                        <Text $active={item === currentPage}>{item}</Text>
                    </Button>
                ) : (
                    <Button type="button" key={item} disabled aria-hidden="true" tabIndex={-1}>
                        <Text $active={false}>…</Text>
                    </Button>
                )
            )}

            <Button
                type="button"
                onClick={() => goTo(currentPage + 1)}
                disabled={currentPage >= total}
                aria-label="Próxima página"
            >
                <ArrowIcon isLeft={true} $active={currentPage >= total} />
            </Button>
        </PaginationContainer>
    );
};
