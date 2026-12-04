import { apiClient } from './requestMethods';
import { saveUser, getUser, onSessionEnd } from '../auth/session';

// answers every request with the given status and records the headers sent
const respondWith = status => {
    const sent = [];
    apiClient.defaults.adapter = async config => {
        sent.push(config.headers);
        const response = { status, data: {}, headers: {}, config };
        if (status >= 400) {
            const error = new Error(`Request failed with status code ${status}`);
            error.config = config;
            error.response = response;
            throw error;
        }
        return response;
    };
    return sent;
};

describe('apiClient', () => {
    beforeEach(() => localStorage.clear());

    test('reads the token on every request', async () => {
        const sent = respondWith(200);
        await apiClient.get('/module');
        saveUser({ token: 'abc' });
        await apiClient.get('/module');
        expect(sent[0].Authorization).toBeUndefined();
        expect(sent[1].Authorization).toBe('Bearer abc');
    });

    test('ends the session when the API rejects the token', async () => {
        respondWith(401);
        saveUser({ token: 'expired' });
        const listener = vi.fn();
        const unsubscribe = onSessionEnd(listener);
        await expect(apiClient.get('/user')).rejects.toThrow();
        unsubscribe();
        expect(getUser()).toBeNull();
        expect(listener).toHaveBeenCalledWith('expired');
    });

    test('keeps the page in charge of a 401 without token, such as a wrong password', async () => {
        respondWith(401);
        const listener = vi.fn();
        const unsubscribe = onSessionEnd(listener);
        await expect(apiClient.post('/auth/signin', {})).rejects.toThrow();
        unsubscribe();
        expect(listener).not.toHaveBeenCalled();
    });
});
