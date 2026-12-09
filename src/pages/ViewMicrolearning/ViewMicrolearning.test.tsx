import '@testing-library/jest-dom';
import { render, type RenderResult } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import ViewMicrolearning from './ViewMicrolearning';

let component: RenderResult;

beforeEach(() => {
    component = render(
        <MemoryRouter>
            <ViewMicrolearning />
        </MemoryRouter>,
    );
});

describe('<ViewMicrolearning />', () => {
    test('CP42 renders content', () => {
        component.getByText('Ver información del Microcontenido');
    });
});
