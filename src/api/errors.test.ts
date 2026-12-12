import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';
import { apiErrorMessage } from './errors';

const responseError = (status: number, data: unknown) => {
    const config = { headers: new AxiosHeaders() };
    const response: AxiosResponse = { status, statusText: '', data, headers: {}, config };
    return new AxiosError(`Request failed with status code ${status}`, undefined, config, null, response);
};

describe('apiErrorMessage', () => {
    test('uses the message of the API', () => {
        const error = responseError(409, { error: 'El módulo ya existe', code: 'CONFLICT' });
        expect(apiErrorMessage(error, 'fallback')).toBe('El módulo ya existe');
    });

    test('explains a 413 without body, such as one from a proxy', () => {
        expect(apiErrorMessage(responseError(413, ''))).toMatch(/demasiado grande/);
    });

    test('falls back when there is no response', () => {
        expect(apiErrorMessage(new AxiosError('Network Error'), 'fallback')).toBe('fallback');
        expect(apiErrorMessage(new Error('boom'), 'fallback')).toBe('fallback');
    });
});
