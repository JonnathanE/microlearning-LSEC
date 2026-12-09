import '@testing-library/jest-dom';
import { fireEvent, type RenderResult, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import UpdateMicrolearning from './UpdateMicrolearning';

let component: RenderResult;

beforeEach(() => {
    component = render(
        <MemoryRouter>
            <UpdateMicrolearning />
        </MemoryRouter>,
    );
});

describe('<UpdateMicrolearning />', () => {
    test('CP39 renders content', () => {
        component.getByText('Título de la Cápsula de Aprendizaje');
        component.getByText('Lección');
        component.getByText('Actualizar Cápsula:');
        component.getByText('Actualizar');
    });

    test('CP40 input title change', () => {
        const inputName = component.getByTestId('inputTitle') as HTMLInputElement;
        expect(inputName.value).toBe('');
        fireEvent.change(inputName, { target: { value: 'Name' } });
        expect(inputName.value).toBe('Name');
    });
});
