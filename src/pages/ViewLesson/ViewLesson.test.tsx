import '@testing-library/jest-dom';
import { type RenderResult, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import ViewLesson from './ViewLesson';

let component: RenderResult;

beforeEach(() => {
    component = render(
        <MemoryRouter>
            <ViewLesson />
        </MemoryRouter>,
    );
});

describe('<ViewLesson />', () => {
    test('CP27 renders content', () => {
        component.getByText('Ver información de la lección');
    });
});
