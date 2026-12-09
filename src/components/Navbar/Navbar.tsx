import { useState } from 'react';
import { FaGraduationCap, FaHome, FaSignOutAlt, FaTrophy } from 'react-icons/fa';
import { Link, NavLink } from 'react-router';
import useAuth from '../../auth/useAuth';
import avatar from '../../img/user-avatar.png';
import ToggleDarkMode from '../ToggleDarkMode/ToggleDarkMode';
import UserDropdown from '../UserDropdown/UserDropsown';

/**
 * TODO: Crear la funcionalidad de obtener datos del usuario desde la API
 * TODO: Obtener datos del usuario desde la API y agregar la imagen del usuario
 * ! el el menu de hamburguesa al presionar click en home, no se cierra el menu
 */

const navItemClass = (active: boolean) =>
    `group text-lg md:text-base lg:text-lg font-medium ${active ? 'text-bookmark-cyan-500' : ''}`;

type Menu = 'Home' | 'Learn' | 'Progress';

const Navbar = ({ activeMenu = 'Home' }: { activeMenu?: Menu }) => {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const auth = useAuth();

    return (
        <nav className='flex justify-between items-center py-8 px-6 mx-auto max-w-(--breakpoint-xl) md:px-12 lg:px-16 xl:px-24 '>
            <NavLink end to='/learn' className='text-3xl md:text-4xl font-bold tracking-wide dark:text-white'>
                LS<span className='text-bookmark-cyan-500'>EC</span>
            </NavLink>
            <div
                className={`inset-0 transition-all z-20 md:static md:bg-transparent md:flex items-center justify-center space-y-8 md:space-y-0 md:space-x-8 flex-col md:flex-row lg:space-x-14 bg-white/70 backdrop-blur-xl dark:bg-gray-800/90 ${sidebarOpen ? 'fixed flex' : 'hidden'}`}
            >
                <ul className='flex flex-col md:flex-row items-center space-y-6 md:space-y-0 md:space-x-6 lg:md:-x-8 dark:text-white'>
                    {auth.isLogged() && (
                        <>
                            <div className='flex gap-3 items-center px-4 py-2 sm:hidden'>
                                <img
                                    className='w-10 h-10 rounded-full object-cover'
                                    src={avatar}
                                    alt='Extra small avatar'
                                />
                                <div className='flex flex-col truncate'>
                                    <span className='font-bold text-ellipsis overflow-hidden ...'>
                                        {auth.user?.name}
                                    </span>
                                    {/* <NavLink to='/' className="text-bookmark-cyan-500">
                                    Ver perfil
                                </NavLink> */}
                                </div>
                            </div>
                            <div className='sm:hidden'>
                                <ToggleDarkMode />
                            </div>
                        </>
                    )}

                    <li className={navItemClass(activeMenu === 'Home')}>
                        <div className='flex items-center gap-2'>
                            <FaHome />
                            <NavLink to='/'>Home</NavLink>
                        </div>
                        <div className='h-0.5 bg-bookmark-cyan-500 scale-x-0 group-hover:scale-100 transition-transform origin-left rounded-full duration-300 ease-out'></div>
                    </li>
                    {auth.isLogged() ? (
                        <>
                            <li className={navItemClass(activeMenu === 'Learn')}>
                                <div className='flex items-center gap-2'>
                                    <FaGraduationCap />
                                    <NavLink to='/learn'>Aprender</NavLink>
                                </div>
                                <div className='h-0.5 bg-bookmark-cyan-500 scale-x-0 group-hover:scale-100 transition-transform origin-left rounded-full duration-300 ease-out'></div>
                            </li>
                            <li className={navItemClass(activeMenu === 'Progress')}>
                                <div className='flex items-center gap-2'>
                                    <FaTrophy />
                                    <NavLink to='/learn/progress'>Progreso</NavLink>
                                </div>
                                <div className='h-0.5 bg-bookmark-cyan-500 scale-x-0 group-hover:scale-100 transition-transform origin-left rounded-full duration-300 ease-out'></div>
                            </li>
                            <li className='group text-lg md:hidden font-medium'>
                                <div className='flex items-center gap-2'>
                                    <FaSignOutAlt />
                                    <Link to='/' onClick={auth.logout}>
                                        Cerrar sesión
                                    </Link>
                                </div>
                                <div className='h-0.5 bg-bookmark-cyan-500 scale-x-0 group-hover:scale-100 transition-transform origin-left rounded-full duration-300 ease-out'></div>
                            </li>
                        </>
                    ) : (
                        <>
                            <NavLink
                                to='/signin'
                                className='flex justify-center items-center w-full sm:hidden h-13 px-3 font-medium text-bookmark-cyan-500 dark:text-white  whitespace-nowrap '
                            >
                                Iniciar sesión
                            </NavLink>
                            <NavLink
                                to='/signup'
                                className='flex justify-center items-center h-13 px-3 font-medium text-white bg-bookmark-cyan-500 rounded-xl hover:shadow-primary transition-shadow duration-300 whitespace-nowrap sm:hidden'
                            >
                                Crear cuenta
                            </NavLink>
                        </>
                    )}
                </ul>
            </div>
            <div className='hidden md:flex md:flex-row items-center md:space-y-0 md:space-x-1'>
                {auth.isLogged() ? (
                    <UserDropdown />
                ) : (
                    <>
                        <ToggleDarkMode />
                        <NavLink
                            to='/signin'
                            className='flex justify-center items-center w-full sm:w-auto h-13 px-3 font-medium text-bookmark-cyan-500 dark:text-white  whitespace-nowrap '
                        >
                            Iniciar sesión
                        </NavLink>
                        <NavLink
                            to='/signup'
                            className='flex justify-center items-center h-13 px-3 font-medium text-white bg-bookmark-cyan-500 rounded-xl hover:shadow-primary transition-shadow duration-300 whitespace-nowrap'
                        >
                            Crear cuenta
                        </NavLink>
                    </>
                )}
            </div>
            <button
                type='button'
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className='block md:hidden relative z-30'
                aria-label='Menú'
            >
                <svg
                    aria-hidden='true'
                    viewBox='0 0 24 24'
                    fill='none'
                    xmlns='http://www.w3.org/2000/svg'
                    className='w-8 h-8 fill-current text-gray-900 dark:text-white'
                >
                    <rect x='4' y='6' width='7' height='2' rx='1' />
                    <rect x='13' y='16' width='7' height='2' rx='1' />
                    <rect x='4' y='11' width='16' height='2' rx='1' />
                </svg>
            </button>
        </nav>
    );
};

export default Navbar;
