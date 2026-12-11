import axios from "axios";

const BASE_URL = import.meta.env.VITE_BASE_URL || import.meta.env.VITE_API_URL || 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const ACCESS_TOKEN = import.meta.env.VITE_ACCESS_TOKEN;

/**
 * Cliente da API do TMDB. Usa o token de leitura (v4) quando existe;
 * senão, envia a chave (v3) como parâmetro.
 */
export const api = axios.create({
    baseURL: BASE_URL,
    timeout: 15000,
    headers: ACCESS_TOKEN ? { Authorization: `Bearer ${ACCESS_TOKEN}` } : undefined,
    params: {
        ...(ACCESS_TOKEN ? {} : { api_key: API_KEY }),
        language: "pt-BR",
    },
});

export const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p';

/** Monta a URL de uma imagem do TMDB ou devolve null se o filme não tiver imagem */
export function imageUrl(path: string | null | undefined, size: 'w500' | 'w1280' = 'w500'): string | null {
    return path ? `${IMAGE_BASE_URL}/${size}${path}` : null;
}
