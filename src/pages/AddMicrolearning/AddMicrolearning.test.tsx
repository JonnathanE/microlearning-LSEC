import '@testing-library/jest-dom';
import { fireEvent, type RenderResult, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import AddMicrolearning from './AddMicrolearning';

let component: RenderResult;

beforeEach(() => {
    component = render(
        <MemoryRouter>
            <AddMicrolearning />
        </MemoryRouter>,
    );
});

describe('<AddMicrolearning />', () => {
    test('CP36 renders content', () => {
        component.getByText('Título del Microcontenido');
        component.getByText('Lección');
        component.getByText('Selecciona una Lección');
        component.getByText('Imágen representativa');
        component.getByText('Gif');
        component.getByText('Regresar');
        component.getByText('Crear');
    });

    test('CP37 input title name change', () => {
        const inputName = component.getByTestId('inputTitle') as HTMLInputElement;
        expect(inputName.value).toBe('');
        fireEvent.change(inputName, { target: { value: 'Name' } });
        expect(inputName.value).toBe('Name');
    });

    test('CP38 clicking the button regresar', () => {
        const btnCrear = component.getByText('Regresar');
        fireEvent.click(btnCrear);
    });
});
