import {IMovieCustomDataService} from "./IMovieCustomDataService.ts";
import {languagesMovies} from "../../utils/filter-input-values.ts";

export const movieCustomDataService: IMovieCustomDataService = {
    formatCountryCodeToName(countryId: string): string {
        const languageMovie = languagesMovies.find((language) => language.id === countryId);
        return languageMovie?.name ?? countryId;
    },

    formatData(data: string): string {
        if (!data || !/^\d{4}-\d{2}-\d{2}$/.test(data)) return "Não informada";
        const [ano, mes, dia] = data.split("-");
        return `${dia}/${mes}/${ano}`;
    },

    formatNumber(number: number): string {
        if (!Number.isFinite(number) || number === 0) return "Não informado";
        const sign = number < 0 ? "-" : "";
        const abs = Math.abs(number);
        if (abs >= 1e9) return `${sign}$${(abs / 1e9).toFixed(2)}B`;
        if (abs >= 1e6) return `${sign}$${(abs / 1e6).toFixed(2)}M`;
        if (abs >= 1e3) return `${sign}$${(abs / 1e3).toFixed(2)}K`;
        return `${sign}$${abs}`;
    },

    formatPorcentageMovieRating(voteAverage: number): number {
        if (!Number.isFinite(voteAverage)) return 0;
        return Math.min(100, Math.max(0, Math.round(voteAverage * 10)));
    },

    formatStatusToPortugues(status: string): string {
        const statusInPortuques: Record<string, string> = {
            "Released": "Lançado",
            "Post Production": "Pós-produção",
            "In Production": "Em produção",
            "Planned": "Planejado",
            "Rumored": "Rumor",
            "Canceled": "Cancelado",
        };

        return statusInPortuques[status] || status;
    },

    formatTime(timeInMinutes: number): string {
        if (!timeInMinutes || timeInMinutes < 0) return "Não informada";
        const hours = Math.floor(timeInMinutes / 60);
        const restMinutes = timeInMinutes % 60;

        return hours > 0
            ? `${hours}h ${restMinutes.toString().padStart(2, '0')}m`
            : `${restMinutes}m`;
    }
}