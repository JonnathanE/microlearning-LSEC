import axios from 'axios';
import { clearSession, getToken } from '../auth/session';
import { API } from '../config';

export const apiClient = axios.create({
    baseURL: API,
});

// the token is read on every request, so it is never stale after signing in
apiClient.interceptors.request.use((config) => {
    const token = getToken();
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

// a 401 on a request that carried a token means the session expired;
// without a token (e.g. a wrong password on sign in) the page shows the error
apiClient.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
        if (axios.isAxiosError(error) && error.response?.status === 401 && error.config?.headers?.Authorization) {
            clearSession('expired');
        }
        return Promise.reject(error);
    },
);
