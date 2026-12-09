import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import useAuth from '../auth/useAuth';

// Renders the page only when nobody is signed in (sign-in and sign-up pages)
const PublicRouteStudent = ({ children }: { children: ReactNode }) => {
    const auth = useAuth();

    return !auth.isLogged() ? children : <Navigate to='/' replace />;
};

export default PublicRouteStudent;
