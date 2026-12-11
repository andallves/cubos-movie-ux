export type PageItem = number | 'ellipsis-start' | 'ellipsis-end';

/** O TMDB não devolve páginas além da 500, mesmo quando total_pages é maior */
export const TMDB_MAX_PAGES = 500;

export function clampTotalPages(totalPages: number): number {
    if (!Number.isFinite(totalPages) || totalPages < 1) return 1;
    return Math.min(Math.floor(totalPages), TMDB_MAX_PAGES);
}

const range = (start: number, end: number) => Array.from({ length: end - start + 1 }, (_, i) => start + i);

/**
 * Números exibidos na paginação. Mostra sempre a primeira e a última página,
 * a página atual com seus vizinhos e reticências no lugar dos intervalos.
 * `siblings` é quantas páginas aparecem de cada lado da atual.
 */
export function getPaginationItems(currentPage: number, totalPages: number, siblings = 1): PageItem[] {
    const total = clampTotalPages(totalPages);
    const current = Math.min(Math.max(1, currentPage), total);
    // primeira + última + atual + vizinhos + 2 reticências
    const slots = siblings * 2 + 5;

    if (total <= slots) return range(1, total);

    const left = Math.max(current - siblings, 1);
    const right = Math.min(current + siblings, total);
    const showLeftDots = left > 3;
    const showRightDots = right < total - 2;

    if (!showLeftDots) {
        return [...range(1, slots - 2), 'ellipsis-end', total];
    }
    if (!showRightDots) {
        return [1, 'ellipsis-start', ...range(total - (slots - 3), total)];
    }
    return [1, 'ellipsis-start', ...range(left, right), 'ellipsis-end', total];
}
