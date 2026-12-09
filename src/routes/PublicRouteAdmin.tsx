import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import useAuth from '../auth/useAuth';

// Renders the page only when no admin is signed in (admin sign-in page)
const PublicRouteAdmin = ({ children }: { children: ReactNode }) => {
    const auth = useAuth();

    return !auth.isAdmin() ? children : <Navigate to='/admin/dashboard' replace />;
};

export default PublicRouteAdmin;
