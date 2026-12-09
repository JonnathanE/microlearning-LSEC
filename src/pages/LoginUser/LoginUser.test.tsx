import '@testing-library/jest-dom';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import LoginUser from './LoginUser';

beforeEach(() => {
    render(
        <MemoryRouter>
            <LoginUser />
        </MemoryRouter>,
    );
});

describe('<LoginUser />', () => {
    test('CP05 render login user', () => {
        screen.getByText('Correo electrónico');
        screen.getByText('Contraseña');
        screen.getByLabelText('iniciar sesion');
        expect(screen.getByRole('link', { name: 'Regístrate' })).toHaveAttribute('href', '/signup');
    });

    test('CP06 input email change', () => {
        const inputEmail = screen.getByLabelText('email') as HTMLInputElement;
        expect(inputEmail.value).toBe('');
        fireEvent.change(inputEmail, { target: { value: 'jonathan@test.com' } });
        expect(inputEmail.value).toBe('jonathan@test.com');
    });

    test('CP07 input password change', () => {
        const inputPassword = screen.getByLabelText('password') as HTMLInputElement;
        expect(inputPassword.value).toBe('');
        fireEvent.change(inputPassword, { target: { value: 'mypassword' } });
        expect(inputPassword.value).toBe('mypassword');
    });
});
