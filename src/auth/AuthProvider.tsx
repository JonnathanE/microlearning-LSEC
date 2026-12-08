import { createContext, useEffect, useState, type ReactNode } from 'react';
import Swal from 'sweetalert2';
import type { Session } from '../types/api';
import { clearSession, getUser, isAdminSession, onSessionEnd, saveAdmin, saveUser } from './session';

export interface Auth {
    user: Session | null;
    login(user: Session): void;
    logout(): void;
    isLogged(): boolean;
    loginAdmin(user: Session): void;
    isAdmin(): boolean;
}

// without a provider (e.g. a component rendered alone in a test) nobody is signed in
const signedOut: Auth = {
    user: null,
    login() {},
    logout() {},
    isLogged: () => false,
    loginAdmin() {},
    isAdmin: () => false,
};

export const AuthContext = createContext<Auth>(signedOut);

const AuthProvider = ({ children }: { children: ReactNode }) => {

    const [user, setUser] = useState(getUser);
    const [admin, setAdmin] = useState(isAdminSession);

    // the session can also end outside React, when the API rejects an expired token;
    // the route guards then redirect to the sign in page
    useEffect(() => onSessionEnd(reason => {
        setUser(null);
        setAdmin(false);
        if (reason === 'expired') {
            Swal.fire({
                title: 'Sesión terminada',
                icon: 'info',
                text: 'Su sesión expiró. Inicie sesión de nuevo para continuar.',
                confirmButtonText: 'Aceptar'
            });
        }
    }), []);

    const contextValue: Auth = {
        user,
        login(user) {
            saveUser(user);
            setUser(user);
        },
        logout() {
            clearSession('logout');
        },
        isLogged() {
            return !!user;
        },
        loginAdmin(user) {
            saveUser(user);
            saveAdmin();
            setUser(user);
            setAdmin(true);
        },
        isAdmin() {
            return admin;
        }
    };

    return <AuthContext.Provider value={contextValue}>
        {children}
    </AuthContext.Provider>;
};

export default AuthProvider;
