import { apiErrorMessage } from './errors';

describe('apiErrorMessage', () => {
    test('uses the message of the API', () => {
        const error = { response: { status: 409, data: { error: 'El módulo ya existe', code: 'CONFLICT' } } };
        expect(apiErrorMessage(error, 'fallback')).toBe('El módulo ya existe');
    });

    test('explains a 413 without body, such as one from a proxy', () => {
        expect(apiErrorMessage({ response: { status: 413, data: '' } })).toMatch(/demasiado grande/);
    });

    test('falls back when there is no response', () => {
        expect(apiErrorMessage(new Error('Network Error'), 'fallback')).toBe('fallback');
    });
});
