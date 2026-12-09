import '@testing-library/jest-dom';
import { type RenderResult, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import LandingPage from './LandingPage';

let component: RenderResult;

beforeEach(() => {
    component = render(
        <MemoryRouter>
            <LandingPage />
        </MemoryRouter>,
    );
});

describe('<LandingPage />', () => {
    test('CP46 renders content', () => {
        component.getByText('Ahora de aprender algo nuevo');
    });
});
