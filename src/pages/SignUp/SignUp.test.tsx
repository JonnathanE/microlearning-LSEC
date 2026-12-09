import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import SignUp from './SignUp';

beforeEach(() => {
    render(
        <MemoryRouter>
            <SignUp />
        </MemoryRouter>,
    );
});

describe('<SignUp />', () => {
    test('CP01 render signup user', () => {
        screen.getByText('Correo electrónico');
        screen.getByText('Contraseña');
        screen.getByTestId('btnSubmit');
        expect(screen.getByRole('link', { name: 'Inicia sesión' })).toHaveAttribute('href', '/signin');
    });

    test('CP02 input name change', () => {
        const inputPassword = screen.getByTestId('name') as HTMLInputElement;
        expect(inputPassword.value).toBe('');
        fireEvent.change(inputPassword, { target: { value: 'myname' } });
        expect(inputPassword.value).toBe('myname');
    });

    test('CP03 input email change', () => {
        const inputEmail = screen.getByTestId('email') as HTMLInputElement;
        expect(inputEmail.value).toBe('');
        fireEvent.change(inputEmail, { target: { value: 'jonathan@test.com' } });
        expect(inputEmail.value).toBe('jonathan@test.com');
    });

    test('CP04 input password change', () => {
        const inputPassword = screen.getByTestId('password') as HTMLInputElement;
        expect(inputPassword.value).toBe('');
        fireEvent.change(inputPassword, { target: { value: 'mypassword' } });
        expect(inputPassword.value).toBe('mypassword');
    });
});
