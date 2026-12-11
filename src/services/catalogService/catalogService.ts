import { api } from "../../utils/api.ts";
import { SelectorValuesOptions } from "../../types/filter.ts";

type ProviderResponse = { results: { provider_id: number; provider_name: string; display_priority: number }[] };
type CountryResponse = { iso_3166_1: string; english_name: string; native_name: string }[];
type PersonResponse = { results: { id: number; name: string; known_for_department: string }[] };

/** Listas que vêm da própria API, para não ficarem desatualizadas */
export const catalogService = {
    /** Plataformas de streaming disponíveis no Brasil */
    async getWatchProviders(region = "BR"): Promise<SelectorValuesOptions[]> {
        const { data } = await api.get<ProviderResponse>("/watch/providers/movie", { params: { watch_region: region } });
        return [...data.results]
            .sort((a, b) => a.display_priority - b.display_priority)
            .map((provider) => ({ id: String(provider.provider_id), name: provider.provider_name }));
    },

    /** Países com código ISO 3166-1, em português */
    async getCountries(): Promise<SelectorValuesOptions[]> {
        const { data } = await api.get<CountryResponse>("/configuration/countries");
        return data
            .map((country) => ({ id: country.iso_3166_1, name: country.native_name || country.english_name }))
            .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    },

    /** Ids das pessoas cujo nome corresponde ao texto (até 3) */
    async findPersonIds(name: string): Promise<number[]> {
        const query = name.trim();
        if (!query) return [];
        const { data } = await api.get<PersonResponse>("/search/person", { params: { query } });
        return data.results.slice(0, 3).map((person) => person.id);
    },
};
