import { zodResolver } from '@hookform/resolvers/zod';
import { Lottie } from 'lottie-react';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { NavLink, useLocation, useNavigate } from 'react-router';
import { z } from 'zod';
import animationBg from '../../animation/107800-login-leady.json';
import { signupUser } from '../../api/apiCallsUser';
import { apiErrorMessage } from '../../api/errors';
import useAuth from '../../auth/useAuth';
import Alert from '../../components/Alert/Alert';
import Loader from '../../components/Loader/Loader';
import Modal from '../../components/Modal/Modal';
import { requiredEmail, requiredString } from '../../utils/validation';
// import ToggleDarkMode from '../../components/ToggleDarkMode/ToggleDarkMode';

import { AiOutlineUser } from 'react-icons/ai';
import emailIcon from '../../img/email.svg';
import lockIcon from '../../img/lock.svg';
import backgroundLsec from '../../img/logo_lsec.png';

const Signup = () => {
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
            'El correo electrónico es un campo obligatorio',
            'El correo electrónico debe ser un correo electrónico válido',
        ),
        // same limits as the API
        password: requiredString('La contraseña es un campo requerido')
            .min(8, 'La contraseña debe tener al menos 8 caracteres')
            .max(128, 'La contraseña no puede superar los 128 caracteres'),
        name: z
            .string({ error: 'El nombre es un campo obligatorio' })
            .trim()
            .min(1, 'El nombre es un campo obligatorio')
            .max(32, 'El nombre no puede superar los 32 caracteres'),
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
            const res = await signupUser(data);
            auth.login(res);
            navigate(previusObjectUrl || '/learn');
        } catch (error) {
            setError(apiErrorMessage(error, 'No se pudo conectar con el servidor. Intente de nuevo.'));
            setLoading(false);
        }
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => <p style={{ color: '#ff0000' }}>{messageError}</p>;

    // form structure
    const signInForm = () => (
        <form onSubmit={handleSubmit(clickSubmit)}>
            <div className='pt-6'>
                <label htmlFor='name' className='font-light text-gray-800 dark:text-white'>
                    Nombre
                </label>
                <div className='flex overflow-hidden items-center mt-2 w-full rounded-lg border border-gray-400 transition-all focus-within:shadow-lg focus-within:border-bookmark-cyan-500'>
                    <div className='flex justify-center items-center pl-6'>
                        <AiOutlineUser className='w-6 h-6 pointer-events-none text-gray-500' />
                    </div>
                    <input
                        type='text'
                        id='name'
                        {...register('name')}
                        className='px-4 py-4.5 w-full focus:outline-hidden font-light border-0 focus:ring-0 dark:bg-gray-800'
                        data-testid='name'
                    />
                </div>
                {errors.name && errorValidator(errors.name.message)}
            </div>
            <div className='pt-6'>
                <label htmlFor='email' className='font-light text-gray-800 dark:text-white'>
                    Correo electrónico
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
                        data-testid='email'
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
                        data-testid='password'
                    />
                </div>
                {errors.password && errorValidator(errors.password.message)}
            </div>
            <div className='pt-8'>
                <input
                    type='submit'
                    className='py-4 px-8 w-full text-white bg-bookmark-cyan-500 rounded-lg shadow-lg hover:bg-bookmark-cyan-400 focus:ring-4 focus:ring-cyan-100 focus:outline-hidden'
                    value='Regístrate'
                    data-testid='btnSubmit'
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
        <div className='flex justify-between min-h-screen font-sans text-gray-900 dark:text-white dark:bg-gray-800'>
            {showLoading()}

            <div
                className='hidden relative w-1/2 bg-center bg-no-repeat lg:flex text-center'
                style={{ backgroundImage: `url(${backgroundLsec})` }}
            >
                <Lottie src={animationBg} autoplay loop className='w-full' />
            </div>

            <div className='flex-1 mx-auto max-w-2xl'>
                <div className='flex flex-col px-8 pt-10 lg:px-14 xl:px-24'>
                    <NavLink
                        end
                        to='/'
                        className='text-3xl md:text-4xl font-bold tracking-wide dark:text-white self-center md:self-end'
                    >
                        LS<span className='text-bookmark-cyan-500'>EC</span>
                    </NavLink>
                    {/* <div className='pt-5 self-center md:self-end'>
                        <ToggleDarkMode />
                    </div> */}
                    <div className='pt-20 pb-6'>
                        <h1 className='text-3xl font-bold tracking-wide leading-loose whitespace-nowrap'>
                            A registrarnos!
                        </h1>
                        <span className='font-light text-gray-500 dark:text-gray-400'>
                            Regístrate para aprender Lengua de Señas Ecuatoriana.
                        </span>

                        {error && (
                            <div className='pt-5'>
                                <Alert severity='error'>{error}</Alert>
                            </div>
                        )}

                        {signInForm()}
                        <div className='pt-4'>
                            <div className='font-light text-center text-gray-500 dark:text-gray-400'>
                                ¿Tienes una cuenta?
                                <NavLink to='/signin' className='font-normal text-teal-500 hover:text-teal-600'>
                                    Inicia sesión
                                </NavLink>
                            </div>
                            <div className='flex flex-wrap gap-y-2 justify-between items-center pt-14 text-center whitespace-nowrap'>
                                <span className='flex-1 text-gray-500 dark:text-gray-400'>
                                    © 2021 JEDE. All rights reserved.
                                </span>
                                {/* <span className="flex flex-1 justify-center items-center space-x-1">
                                    <a href="#" className="text-gray-500 hover:text-gray-600">Terms of Service</a>
                                    <span className="text-gray-500">&#183;</span>
                                    <a href="#" className="text-gray-500 hover:text-gray-600">Privacy Policy</a>
                                </span> */}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Signup;
