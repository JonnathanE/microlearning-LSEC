import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import NotFoundPage from './NotFoundPage';

beforeEach(() => {
    render(
        <MemoryRouter>
            <NotFoundPage />
        </MemoryRouter>,
    );
});

describe('<NotFoundPage />', () => {
    test('CP29 renders content', () => {
        screen.getByText('Error 404');
    });
});
