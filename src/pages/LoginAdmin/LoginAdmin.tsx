import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate } from 'react-router';
import { z } from 'zod';
import { loginAdmin } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import useAuth from '../../auth/useAuth';
import Alert from '../../components/Alert/Alert';
import Loader from '../../components/Loader/Loader';
import Modal from '../../components/Modal/Modal';
import emailIcon from '../../img/email.svg';
import lockIcon from '../../img/lock.svg';
import { requiredEmail, requiredString } from '../../utils/validation';

const LoginAdmin = () => {
    // state
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const auth = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const previusObjectUrl = location.state?.from;

    // zod schema to validate inputs
    const schema = z.object({
        email: requiredEmail(
            'El correo electrónico es requerido',
            'El correo electrónico debe ser un correo electrónico válido',
        ),
        password: requiredString('La contraseña es un campo requerido'),
    });

    // initialize the React Hook Form methods
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });
    type FormValues = z.output<typeof schema>;

    // submit method
    const clickSubmit = async (data: FormValues) => {
        setError('');
        setLoading(true);
        try {
            // the API answers 403 when the user is not an administrator
            const res = await loginAdmin(data);
            setLoading(false);
            auth.loginAdmin(res);
            navigate(previusObjectUrl || '/admin/dashboard');
        } catch (error) {
            setLoading(false);
            setError(apiErrorMessage(error, 'No se pudo iniciar sesión. Intente de nuevo.'));
        }
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => <p style={{ color: '#ff0000' }}>{messageError}</p>;

    // form structure
    const signInForm = () => (
        <form onSubmit={handleSubmit(clickSubmit)}>
            <div>
                <label htmlFor='email' className='font-light text-gray-800 dark:text-white'>
                    Correo electrótrico
                </label>
                <div className='flex overflow-hidden items-center mt-2 w-full rounded-lg border border-gray-400 transition-all focus-within:shadow-lg focus-within:border-bookmark-cyan-500'>
                    <div className='flex justify-center items-center pl-6'>
                        <img src={emailIcon} alt='correo icono' className='w-6 h-6 pointer-events-none' />
                    </div>
                    <input
                        type='email'
                        id='email'
                        {...register('email')}
                        className='px-4 py-4.5 w-full focus:outline-hidden font-light border-0 focus:ring-0 dark:bg-gray-800'
                        aria-label='email'
                    />
                </div>
                {errors.email && errorValidator(errors.email.message)}
            </div>
            <div className='pt-6'>
                <label htmlFor='password' className='font-light text-gray-800 dark:text-white'>
                    Contraseña
                </label>
                <div className='flex overflow-hidden items-center mt-2 w-full rounded-lg border border-gray-400 transition-all focus-within:shadow-lg focus-within:border-bookmark-cyan-500'>
                    <div className='flex justify-center items-center pl-6'>
                        <img src={lockIcon} alt='contraseña icono' className='w-6 h-6 pointer-events-none' />
                    </div>
                    <input
                        type='password'
                        id='password'
                        {...register('password')}
                        className='px-4 py-4.5 w-full focus:outline-hidden font-light border-0 focus:ring-0 dark:bg-gray-800'
                        aria-label='password'
                    />
                </div>
                {errors.password && errorValidator(errors.password.message)}
            </div>
            <div className='pt-8'>
                <input
                    type='submit'
                    className='py-4 px-8 w-full text-white bg-bookmark-cyan-500 rounded-lg shadow-lg hover:bg-bookmark-cyan-400 focus:ring-4 focus:ring-cyan-100 focus:outline-hidden'
                    value='Iniciar sesión'
                    aria-label='iniciar sesion'
                    data-testid='form-login-admin-button'
                />
            </div>
        </form>
    );

    // shows loading when submit is executing
    const showLoading = () =>
        loading && (
            <Modal>
                <Loader />
            </Modal>
        );

    return (
        <div className='w-full min-h-screen font-sans text-gray-900 dark:bg-gray-800'>
            <div className='flex flex-col items-center py-5 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24'>
                <h1 className='my-5 font-bold text-xl text-center dark:text-white'>
                    Inicio de sesión para administrador
                </h1>
                {error && (
                    <div className='pt-1'>
                        <Alert severity='error'>{error}</Alert>
                    </div>
                )}
                {showLoading()}
                <div className='w-80 border border-gray-400 rounded-lg px-3 py-8'>{signInForm()}</div>
            </div>
        </div>
    );
};

export default LoginAdmin;
