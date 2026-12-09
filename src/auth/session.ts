// Single place that reads and writes the session. When the refresh token arrives
// (API evolution plan), only this module should need to change.
import type { Session } from '../types/api';

const USER_KEY = 'user';
const ADMIN_KEY = 'auth';

export type SessionEndReason = 'logout' | 'expired';
type SessionEndListener = (reason: SessionEndReason) => void;

const listeners = new Set<SessionEndListener>();

const read = (key: string): unknown => {
    try {
        return JSON.parse(localStorage.getItem(key) ?? 'null');
    } catch {
        return null;
    }
};

export const getUser = () => read(USER_KEY) as Session | null;

export const getToken = () => getUser()?.token ?? null;

export const isAdminSession = () => !!read(ADMIN_KEY);

export const saveUser = (user: Session) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const saveAdmin = () => {
    localStorage.setItem(ADMIN_KEY, JSON.stringify(1));
};

/**
 * Removes the session and notifies the subscribers
 */
export const clearSession = (reason: SessionEndReason = 'logout') => {
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ADMIN_KEY);
    for (const listener of listeners) {
        listener(reason);
    }
};

/**
 * Subscribes to the end of the session. Returns the function that cancels the subscription.
 */
export const onSessionEnd = (listener: SessionEndListener) => {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
};
