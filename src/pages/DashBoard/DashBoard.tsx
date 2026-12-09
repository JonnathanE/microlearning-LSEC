import { FaList, FaPlus, FaTable } from 'react-icons/fa';
import { MdPersonOutline } from 'react-icons/md';
import { NavLink } from 'react-router';
import useAuth from '../../auth/useAuth';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const DashBoard = () => {
    const auth = useAuth();

    const original = () => (
        <div className='flex flex-col'>
            <h1 className='mb-3 text-center font-bold text-bookmark-cyan-500 text-xl'>Panel Administrativo</h1>
            <h2 className='mb-3 font-bold'>
                Bienvenido <span className='text-bookmark-cyan-400'>{auth.user?.name}</span>
            </h2>
            <div className='flex flex-col'>
                <ul>
                    <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>Gestión de Módulos</p>
                    <NavLink to='/admin/showmodules' className='list-group-item'>
                        <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                            <FaTable />
                            <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                Listar módulos
                            </li>
                        </li>
                    </NavLink>
                    <NavLink to='/admin/module/create' className='list-group-item'>
                        <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                            <FaPlus />
                            <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>
                                Crear módulo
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

                    <p className='text-sm font-bold text-gray-400 mt-[15px] mb-[5px]'>LISTS</p>
                    <NavLink to='/admin/showusers'>
                        <li className='flex items-center p-[5px] cursor-pointer hover:bg-bookmark-cyan-100 dark:hover:bg-gray-600'>
                            <MdPersonOutline />
                            <li className='text-sm font-semibold text-gray-500 ml-[10px] dark:text-white'>Usuarios</li>
                        </li>
                    </NavLink>
                </ul>
            </div>
        </div>
    );

    return (
        <LayoutAdmin>
            <div className='p-10 dark:text-white'>{original()}</div>
        </LayoutAdmin>
    );
};

export default DashBoard;
