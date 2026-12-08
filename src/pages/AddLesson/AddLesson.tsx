import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Module } from '../../types/api';
import { requiredString } from '../../utils/validation';
import { imageFile, IMAGE_ACCEPT, MAX_ICON_SIZE } from '../../utils/imageFile';
import { zodResolver } from '@hookform/resolvers/zod';
// import { NavLink } from 'react-router';
import { addLesson, getModules } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';
import Spinner from '../../components/Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const AddLesson = () => {

    const [modules, setModules] = useState<Module[]>([]);
    const [loading, setLoading] = useState(false);

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        name: requiredString('El nombre de la lección es requerido'),
        module: requiredString('Debe de elegir un módulo'),
        icon: imageFile('el ícono', MAX_ICON_SIZE)
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    type FormValues = z.output<typeof schema>;

    // submit method
    const clickSubmit = async (data: FormValues) => {
        const formData = new FormData();
        setLoading(true);
        formData.append('name', data.name);
        formData.append('module', data.module);
        formData.append('icon', data.icon);
        try {
            await addLesson(formData);
            setLoading(false);
            MySwal.fire('¡Lección creado con éxito!', '', 'success');
            reset();
        } catch (error) {
            setLoading(false);
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Hubo un error al crear la lección. Intente de nuevo.')
            })
        }
    };

    const init = async () => {
        try {
            const res = await getModules();
            setModules(res);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'No se cargaron los módulos. Intente de nuevo.')
            })
        }
    }

    useEffect(() => {
        init();
    }, [])

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    // form structure
    const signInForm = () => (
        <form className='flex flex-col gap-13 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor="iconFile">Icono
                </label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('icon')} id='iconFile' className='' data-testid='inputFileIcon' />
                {errors.icon && errorValidator(errors.icon.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Nombre de la lección</label>
                <input type="text" {...register('name')} className='dark:bg-gray-800' data-testid='inputName' />
                {errors.name && errorValidator(errors.name.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Módulo</label>
                <select {...register('module')} className='dark:bg-gray-800' >
                    <option value=''>Selecciona Módulo</option>
                    {modules && modules.map((c, i) => (
                        <option key={i} value={c._id}>{c.name}</option>
                    ))}
                </select>
                {errors.module && errorValidator(errors.module.message)}
            </div>
            {/* <NavLink to='/admin/dashboard'>
                <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
            </NavLink> */}
            <input type='submit' className="w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value="Crear" />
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
                    <h2 className='font-bold text-xl text-gray-400 text-start'>Crear nueva Lección</h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white'>
                    {showLoading()}
                    {signInForm()}
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default AddLesson;