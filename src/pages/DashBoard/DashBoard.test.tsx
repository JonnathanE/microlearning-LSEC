import '@testing-library/jest-dom';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import DashBoard from './DashBoard';

beforeEach(() => {
    render(
        <MemoryRouter>
            <DashBoard />
        </MemoryRouter>,
    );
});

describe('<DashBoard />', () => {
    test('CP31 renders content', () => {
        screen.getByText('Gestión de Módulos');
    });
});
