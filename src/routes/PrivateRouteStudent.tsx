import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuth from '../auth/useAuth';

// Renders the page only for a signed-in user; otherwise sends them to sign in and back here afterwards
const PrivateRouteStudent = ({ children }: { children: ReactNode }) => {
    const auth = useAuth();
    const location = useLocation();

    return auth.isLogged() ? children : <Navigate to='/signin' state={{ from: location }} replace />;
};

export default PrivateRouteStudent;
