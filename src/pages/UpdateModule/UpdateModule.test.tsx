import '@testing-library/jest-dom';
import { fireEvent, type RenderResult, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import UpdateModule from './UpdateModule';

let component: RenderResult;

beforeEach(() => {
    component = render(
        <MemoryRouter>
            <UpdateModule />
        </MemoryRouter>,
    );
});

describe('<UpdateModule />', () => {
    test('CP20 renders content', () => {
        component.getByText('Modificar el módulo');
        component.getByText('Número de módulo');
        component.getByText('Nombre');
        component.getByText('Regresar');
        component.getByText('Actualizar');
    });

    test('CP21 input number change', () => {
        const inputNumber = component.getByTestId('inputNumber') as HTMLInputElement;
        expect(inputNumber.value).toBe('');
        fireEvent.change(inputNumber, { target: { value: 3 } });
        expect(inputNumber.value).toBe('3');
    });

    test('CP22 input name change', () => {
        const inputName = component.getByTestId('inputName') as HTMLInputElement;
        expect(inputName.value).toBe('');
        fireEvent.change(inputName, { target: { value: 'Modulo 1' } });
        expect(inputName.value).toBe('Modulo 1');
    });

    test('CP23 clicking the button regresar', () => {
        const btnCrear = component.getByText('Regresar');
        fireEvent.click(btnCrear);
    });
});
