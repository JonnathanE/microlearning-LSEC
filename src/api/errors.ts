import axios from 'axios';
import type { ApiError } from '../types/api';

const TOO_LARGE = 'El archivo es demasiado grande. El ícono admite hasta 1 MB y el resto de archivos hasta 10 MB.';

/**
 * Message to show for a failed API call. The API answers { error, code, details? }.
 * @param error error thrown by the API client
 * @param fallback message when the API did not send one (network error, proxy, etc.)
 */
export const apiErrorMessage = (error: unknown, fallback = 'Hubo un error. Intente de nuevo.'): string => {
    if (!axios.isAxiosError<Partial<ApiError>>(error)) return fallback;
    const response = error.response;
    if (response?.data?.error) return response.data.error;
    if (response?.status === 413) return TOO_LARGE;
    return fallback;
};

/** HTTP status of a failed API request, or undefined when there was no response */
export const errorStatus = (error: unknown): number | undefined =>
    axios.isAxiosError(error) ? error.response?.status : undefined;
