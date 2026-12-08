import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import AppRoutes from './routes/Routes';
import {
  QueryClient,
  QueryClientProvider,
} from 'react-query';
// import { ReactQueryDevtools } from 'react-query/devtools';

import AuthProvider from './auth/AuthProvider';

import './index.css';

const queryClient = new QueryClient()

createRoot(document.getElementById('root')).render(
  <QueryClientProvider client={queryClient}>
    <StrictMode>
      <AuthProvider>
        <AppRoutes />
        {/* <ReactQueryDevtools /> */}
      </AuthProvider>
    </StrictMode>
  </QueryClientProvider>
);
