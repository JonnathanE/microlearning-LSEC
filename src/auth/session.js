// Single place that reads and writes the session. When the refresh token arrives
// (API evolution plan), only this module should need to change.

const USER_KEY = 'user';
const ADMIN_KEY = 'auth';

const listeners = new Set();

const read = key => {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
};

export const getUser = () => read(USER_KEY);

export const getToken = () => getUser()?.token ?? null;

export const isAdminSession = () => !!read(ADMIN_KEY);

export const saveUser = user => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const saveAdmin = () => {
    localStorage.setItem(ADMIN_KEY, JSON.stringify(1));
};

/**
 * Removes the session and notifies the subscribers
 * @param {'logout' | 'expired'} reason
 */
export const clearSession = (reason = 'logout') => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ADMIN_KEY);
    listeners.forEach(listener => listener(reason));
};

/**
 * Subscribes to the end of the session. Returns the function that cancels the subscription.
 */
export const onSessionEnd = listener => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};
