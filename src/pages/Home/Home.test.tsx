import '@testing-library/jest-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import Home from './Home';

const queryClient = new QueryClient();

beforeEach(() => {
    render(
        <QueryClientProvider client={queryClient}>
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        </QueryClientProvider>,
    );
});

describe('<Home />', () => {
    test('CP30 renders content', () => {
        screen.getByText(/El éxito requiere de persistencia/);
    });
});
