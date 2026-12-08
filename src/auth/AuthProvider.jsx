import { createContext, useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import { getUser, isAdminSession, saveUser, saveAdmin, clearSession, onSessionEnd } from './session';

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {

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

    const contextValue = {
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
    }

    return <AuthContext.Provider value={contextValue}>
        {children}
    </AuthContext.Provider>
}

export default AuthProvider;
