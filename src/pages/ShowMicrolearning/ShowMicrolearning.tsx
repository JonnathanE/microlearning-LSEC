import { useQuery, useQueryClient } from '@tanstack/react-query';
import { NavLink } from 'react-router';
import { deleteMicrolearning, getMicrolearnings } from '../../api/apiCallsAdmin';
import Alert from '../../components/Alert/Alert';
import Backdrops from '../../components/Backdrops/Backdrops';
import ShowImage from '../../components/ShowImage/ShowImage';
import { alertApiError, alertDeleted, confirmDelete } from '../../utils/alerts';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const ShowMicrolearning = () => {
    const queryClient = useQueryClient();

    const { data, error, isFetching } = useQuery({ queryKey: ['microlearnings'], queryFn: getMicrolearnings });

    const btndeleteMicrolearning = async (microId: string) => {
        if (!(await confirmDelete())) return;
        try {
            await deleteMicrolearning(microId);
            queryClient.invalidateQueries({ queryKey: ['microlearnings'] });
            alertDeleted();
        } catch (error) {
            alertApiError(error, 'Hubo un error al eliminar el microcontenido. Intente de nuevo.');
        }
    };

    return (
        <LayoutAdmin>
            <div className='px-10 py-10 flex flex-col'>
                {isFetching && <Backdrops />}
                {error && <Alert severity='error'>Los datos no se han cargado. Intente de nuevo.</Alert>}
                <div className='overflow-x-auto relative shadow-md sm:rounded-lg'>
                    <table className='w-full text-sm text-left text-gray-500 dark:text-gray-400'>
                        <caption className='p-5 text-lg text-center font-semibold text-gray-900 bg-white dark:text-white dark:bg-gray-800'>
                            Lista de Cápsulas de Aprendizaje
                        </caption>
                        <thead className='text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400'>
                            <tr>
                                <th className='py-3 px-6'>ID</th>
                                <th className='py-3 px-6'>Nombre</th>
                                <th className='py-3 px-6'>Lección</th>
                                <th className='py-3 px-6'>Opciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.map((micro) => (
                                <tr
                                    className='bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600'
                                    key={micro._id}
                                >
                                    <th className='py-4 px-6 font-medium text-gray-900 whitespace-nowrap dark:text-white'>
                                        {micro._id}
                                    </th>
                                    <td className='flex items-center py-4 px-6 text-gray-900 whitespace-nowrap dark:text-white'>
                                        <ShowImage
                                            styles='w-10 h-10 rounded-full'
                                            url={micro.image_url?.url}
                                            name='Cápsula de aprendizaje'
                                            styleLazy='w-10 h-10 bg-gray-300 flex flex-col items-center justify-center object-cover'
                                        />
                                        <div className='pl-3'>
                                            <div className='text-base font-semibold'>{micro.title}</div>
                                            <div className='font-normal text-gray-500'>
                                                {micro.lesson ? micro.lesson.name : 'No asignado'}
                                            </div>
                                        </div>
                                    </td>
                                    <td className='py-4 px-6'>{micro.lesson ? micro.lesson.name : 'No asignado'}</td>
                                    <td className='py-4 px-6 flex flex-row gap-2'>
                                        <button
                                            type='button'
                                            onClick={() => btndeleteMicrolearning(micro._id)}
                                            className='px-2 py-2 text-red-700 bg-red-100 dark:bg-red-200 hover:bg-red-200 dark:hover:bg-red-300 dark:text-red-800 dark:hover:text-red-900 rounded-lg cursor-pointer'
                                        >
                                            Eliminar
                                        </button>
                                        <NavLink to={`/admin/micro/${micro._id}`} className='me-1'>
                                            <button
                                                type='button'
                                                className='px-2 py-2 text-blue-700 bg-green-100 hover:bg-blue-200 rounded-lg dark:bg-blue-200 dark:hover:bg-blue-300 dark:text-blue-800 dark:hover:text-blue-900 cursor-pointer'
                                            >
                                                Ver más
                                            </button>
                                        </NavLink>
                                        <NavLink to={`/admin/micro/update/${micro._id}`}>
                                            <button
                                                type='button'
                                                className='px-2 py-2 text-green-700 bg-green-100 hover:bg-green-200 rounded-lg dark:bg-green-200 dark:hover:bg-green-300 dark:text-green-800 dark:hover:text-green-900 cursor-pointer'
                                            >
                                                Modificar
                                            </button>
                                        </NavLink>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </LayoutAdmin>
    );
};

export default ShowMicrolearning;
