import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router';
import { z } from 'zod';
import { getModuleById, updateModule } from '../../api/apiCallsAdmin';
import Spinner from '../../components/Spinner/Spinner';
import type { Module } from '../../types/api';
import { alertApiError, alertSuccess, confirmSave } from '../../utils/alerts';
import { positiveInteger, requiredString } from '../../utils/validation';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const UpdateModule = () => {
    const [module, setModule] = useState<Module | null>(null);
    const [loading, setLoading] = useState(false);

    // get param moduleId for url
    const { moduleId } = useParams();

    // zod schema to validate inputs
    const schema = z.object({
        number: positiveInteger('Debe de ingresar el número de módulo'),
        name: requiredString('Requiere que ingrese un nombre para el módulo'),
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

    // load the module from the API
    const loadSingleModule = useCallback(async () => {
        if (!moduleId) return;
        try {
            const res = await getModuleById(moduleId);
            setModule(res);
        } catch (error) {
            alertApiError(error, 'Lo sentimos, no se pudieron encontrar los datos');
        }
    }, [moduleId]);

    useEffect(() => {
        loadSingleModule();
    }, [loadSingleModule]);

    // submit method
    const clickSubmit = async (data: FormValues) => {
        setLoading(false);
        if (!(await confirmSave())) return;
        setLoading(true);
        try {
            if (!module) return;
            await updateModule(module._id, data);
            setLoading(false);
            alertSuccess('¡Módulo actualizado con éxito!');
        } catch (error) {
            setLoading(false);
            // a duplicated number or name answers 409 with its own message
            alertApiError(error, 'Hubo un error al actualizar el módulo. Intente de nuevo.');
            loadSingleModule();
        }
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => <p style={{ color: '#ff0000' }}>{messageError}</p>;

    // form structure
    const signInForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor='number'>Número de módulo</label>
                <input
                    type='number'
                    id='number'
                    {...register('number')}
                    defaultValue={module?.number}
                    className='dark:bg-gray-800'
                    min={0}
                    data-testid='inputNumber'
                />
                {errors.number && errorValidator(errors.number.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor='name'>Nombre</label>
                <input
                    type='text'
                    id='name'
                    {...register('name')}
                    defaultValue={module?.name}
                    className='dark:bg-gray-800'
                    data-testid='inputName'
                />
                {errors.name && errorValidator(errors.name.message)}
            </div>
            {/* <NavLink to='/admin/showmodules'>
                        <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
                    </NavLink> */}
            <input
                type='submit'
                className='w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer'
                value='Actualizar'
            />
        </form>
    );

    // shows loading when submit is executing
    const showLoading = () => loading && <Spinner />;

    return (
        <LayoutAdmin>
            <div className='p-5 flex flex-col items-center gap-5'>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg'>
                    <h2 className='font-bold text-xl text-gray-600 dark:text-gray-400 text-start'>
                        Modificar el módulo {module?.name}
                    </h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white'>
                    {showLoading()}
                    {signInForm()}
                </div>
            </div>
        </LayoutAdmin>
    );
};

export default UpdateModule;
