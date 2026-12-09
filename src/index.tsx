import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRoutes from './routes/Routes';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import AuthProvider from './auth/AuthProvider';

import './index.css';

const queryClient = new QueryClient();

const root = document.getElementById('root');
if (!root) throw new Error('index.html has no #root element');

createRoot(root).render(
    <QueryClientProvider client={queryClient}>
        <StrictMode>
            <AuthProvider>
                <AppRoutes />
            </AuthProvider>
        </StrictMode>
    </QueryClientProvider>,
);
