import { IconContext } from 'react-icons';
import { FaList, FaPlus } from 'react-icons/fa';
import { MdAccountCircle, MdDashboard, MdExitToApp, MdPersonOutline, MdSettingsApplications } from 'react-icons/md';
import { Link, NavLink } from 'react-router';
import useAuth from '../../auth/useAuth';

const Sidebar = () => {
    const auth = useAuth();

    return (
        <IconContext.Provider value={{ className: 'text-lg text-bookmark-cyan-500' }}>
            <div className='flex-1 border-r-[0.5px] border-gray-200 min-h-screen bg-white dark:bg-gray-800'>
                <div className='h-[50px] flex items-center justify-center'>
                    <span className='text-xl font-bold text-bookmark-cyan-500'>LSEC</span>
                </div>
                <hr className='h-0 border-[0.5px] border-gray-200' />
                <div className='pl-[10px]'>
                    <ul className='m-0 p-0'>
                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>MAIN</p>
                        <NavLink end to='/admin/dashboard'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <MdDashboard />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Dashboar
                                </li>
                            </li>
                        </NavLink>

                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>LISTS</p>
                        <NavLink to='/admin/showusers'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <MdPersonOutline />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Usuarios
                                </li>
                            </li>
                        </NavLink>

                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>MÓDULOS</p>
                        <NavLink to='/admin/showmodules'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaList />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Listar Módulos
                                </li>
                            </li>
                        </NavLink>
                        <NavLink to='/admin/module/create'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaPlus />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Crear Módulo
                                </li>
                            </li>
                        </NavLink>

                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>LECCIONES</p>
                        <NavLink to='/admin/showlessons'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaList />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Listar lecciones
                                </li>
                            </li>
                        </NavLink>
                        <NavLink to='/admin/lesson/create'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaPlus />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Crear lección
                                </li>
                            </li>
                        </NavLink>

                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>CÁPSULAS</p>
                        <NavLink to='/admin/showmicrolearnings'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaList />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Listar cápsulas
                                </li>
                            </li>
                        </NavLink>
                        <NavLink to='/admin/micro/create'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaPlus />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Crear cápsula
                                </li>
                            </li>
                        </NavLink>

                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>TARJETAS</p>
                        <NavLink to='/admin/showcards'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaList />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Listar tarjetas
                                </li>
                            </li>
                        </NavLink>
                        <NavLink to='/admin/card/create'>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <FaPlus />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Crear tarjeta
                                </li>
                            </li>
                        </NavLink>

                        <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>USER</p>
                        <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                            <MdAccountCircle />
                            <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>Perfil</li>
                        </li>
                        <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                            <MdSettingsApplications />
                            <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                Configuración
                            </li>
                        </li>
                        <Link to='/' onClick={auth.logout}>
                            <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                                <MdExitToApp />
                                <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                    Cerrar sesión
                                </li>
                            </li>
                        </Link>
                    </ul>
                </div>
                <div className='flex items-center m-[10px]'>
                    <div className='w-5 h-5 m-[5px] rounded-lg border border-bookmark-cyan-500 cursor-pointer bg-white'></div>
                    <div className='w-5 h-5 m-[5px] rounded-lg border border-bookmark-cyan-500 cursor-pointer bg-gray-500'></div>
                </div>
            </div>
        </IconContext.Provider>
    );
};

export default Sidebar;
