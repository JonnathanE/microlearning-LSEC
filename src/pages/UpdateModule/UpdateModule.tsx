import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Module } from '../../types/api';
import { requiredString, positiveInteger } from '../../utils/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'react-router';
import { updateModule, getModuleById } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';
import Spinner from '../../components/Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const UpdateModule = () => {

    const [module, setModule] = useState<Module | null>(null);
    const [loading, setLoading] = useState(false);

    // get param moduleId for url
    const { moduleId } = useParams();

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        number: positiveInteger('Debe de ingresar el número de módulo'),
        name: requiredString('Requiere que ingrese un nombre para el módulo'),
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    type FormValues = z.output<typeof schema>;

    // load moduel for API
    const loadSingleModule = async (moduelId: string) => {
        try {
            const res = await getModuleById(moduelId);
            setModule(res);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Lo sentimos, no se pudieron encontrar los datos')
            })
        }
    }

    useEffect(() => {
        loadSingleModule(moduleId!);
    }, [])

    // submit method
    const clickSubmit = (data: FormValues) => {
        setLoading(false);
        MySwal.fire({
            title: <p>¿Quieres guardar los cambios?</p>,
            showCancelButton: true,
            confirmButtonText: `Guardar cambios`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                try {
                    if (!module) return;
                    await updateModule(module._id, data)
                    setLoading(false);
                    MySwal.fire('¡Módulo actualizado con éxito!', '', 'success');
                } catch (error) {
                    setLoading(false);
                    // a duplicated number or name answers 409 with its own message
                    MySwal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: apiErrorMessage(error, 'Hubo un error al actualizar el módulo. Intente de nuevo.')
                    });
                    loadSingleModule(moduleId!);
                }
            }
        })
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    // form structure
    const signInForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Número de módulo</label>
                <input type="number" {...register('number')} defaultValue={module?.number} className='dark:bg-gray-800' min={0} data-testid='inputNumber' />
                {errors.number && errorValidator(errors.number.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Nombre</label>
                <input type="text" {...register('name')} defaultValue={module?.name} className='dark:bg-gray-800' data-testid='inputName' />
                {errors.name && errorValidator(errors.name.message)}
            </div>
            {/* <NavLink to='/admin/showmodules'>
                        <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
                    </NavLink> */}
            <input type='submit' className="w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value="Actualizar" />
        </form>
    )

    // shows loading when submit is executing
    const showLoading = () =>
        loading && (
            <Spinner />
        )

    return (
        <LayoutAdmin>
            <div className='p-5 flex flex-col items-center gap-5'>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg'>
                    <h2 className='font-bold text-xl text-gray-600 dark:text-gray-400 text-start'>Modificar el módulo {module?.name}</h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white'>
                    {showLoading()}
                    {signInForm()}
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default UpdateModule;