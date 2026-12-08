import { AxiosError, type AxiosResponse, type InternalAxiosRequestConfig } from 'axios';
import { getUser, onSessionEnd, saveUser } from '../auth/session';
import { apiClient } from './requestMethods';

const session = (token: string) => ({ token, name: 'Gwen', email: 'gwen@gmail.com' });

// answers every request with the given status and records the headers sent
const respondWith = (status: number) => {
    const sent: InternalAxiosRequestConfig['headers'][] = [];
    apiClient.defaults.adapter = async (config: InternalAxiosRequestConfig) => {
        sent.push(config.headers);
        const response: AxiosResponse = { status, statusText: '', data: {}, headers: {}, config };
        if (status >= 400) {
            throw new AxiosError(`Request failed with status code ${status}`, undefined, config, null, response);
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
        saveUser(session('abc'));
        await apiClient.get('/module');
        expect(sent[0]?.Authorization).toBeUndefined();
        expect(sent[1]?.Authorization).toBe('Bearer abc');
    });

    test('ends the session when the API rejects the token', async () => {
        respondWith(401);
        saveUser(session('expired'));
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
