import type { ReactNode } from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuth from '../auth/useAuth';

// Renders the page only for an admin; otherwise sends them to the admin sign-in and back here afterwards
const PrivateRouteAdmin = ({ children }: { children: ReactNode }) => {
    const auth = useAuth();
    const location = useLocation();

    return auth.isAdmin() ? children : <Navigate to='/admin/signin' state={{ from: location }} replace />;
};

export default PrivateRouteAdmin;
