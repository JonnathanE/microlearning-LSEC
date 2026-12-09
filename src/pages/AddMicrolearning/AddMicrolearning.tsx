import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
// import { NavLink } from 'react-router';
import { addMicrolearning, getLessons } from '../../api/apiCallsAdmin';
import Spinner from '../../components/Spinner/Spinner';
import type { Lesson, Module } from '../../types/api';
import { alertApiError, alertSuccess } from '../../utils/alerts';
import { IMAGE_ACCEPT, imageFile } from '../../utils/imageFile';
import { requiredString } from '../../utils/validation';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const AddMicrolearning = () => {
    const [lessons, setLessons] = useState<Lesson<Module>[]>([]);
    const [loading, setLoading] = useState(false);

    // zod schema to validate inputs
    const schema = z.object({
        title: requiredString('El nombre de la lección es requerido'),
        lesson: requiredString('Debe de elegir un módulo'),
        image: imageFile('la imagen'),
        gif: imageFile('el GIF'),
    });

    // initialize the React Hook Form methods
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });
    type FormValues = z.output<typeof schema>;

    // submit method
    const clickSubmit = async (data: FormValues) => {
        setLoading(true);
        const formData = new FormData();
        formData.append('title', data.title);
        formData.append('lesson', data.lesson);
        formData.append('image', data.image);
        formData.append('gif', data.gif);
        try {
            await addMicrolearning(formData);
            setLoading(false);
            alertSuccess('¡Microcontenido creado con éxito!');
            reset();
        } catch (error) {
            setLoading(false);
            alertApiError(error, 'Hubo un error al crear el microcontenido. Intente de nuevo');
        }
    };

    const init = useCallback(async () => {
        try {
            const res = await getLessons();
            setLessons(res);
        } catch (error) {
            alertApiError(error, 'No se cargaron las lecciones. Intente de nuevo.');
        }
    }, []);

    useEffect(() => {
        init();
    }, [init]);

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => <p style={{ color: '#ff0000' }}>{messageError}</p>;

    // form structure
    const signInForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor='title'>Título de la Cápsulas de Aprendizaje</label>
                <input
                    type='text'
                    id='title'
                    {...register('title')}
                    className='dark:bg-gray-800'
                    data-testid='inputTitle'
                />
                {errors.title && errorValidator(errors.title.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor='lesson'>Lección</label>
                <select id='lesson' {...register('lesson')} className='dark:bg-gray-800'>
                    <option value=''>Selecciona una Lección</option>
                    {lessons?.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.name}
                        </option>
                    ))}
                </select>
                {errors.lesson && errorValidator(errors.lesson.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor='imageFile'>Imágen representativa</label>
                <input
                    type='file'
                    accept={IMAGE_ACCEPT}
                    {...register('image')}
                    id='imageFile'
                    className='dark:bg-gray-800'
                />
                {errors.image && errorValidator(errors.image.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor='gifFile'>Gif</label>
                <input
                    type='file'
                    accept={IMAGE_ACCEPT}
                    {...register('gif')}
                    id='gifFile'
                    className='dark:bg-gray-800'
                />
                {errors.gif && errorValidator(errors.gif.message)}
            </div>
            {/* <NavLink to='/admin/dashboard'>
                <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
            </NavLink> */}
            <input
                type='submit'
                className='w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer'
                value='Crear'
            />
        </form>
    );

    // shows loading when submit is executing
    const showLoading = () => loading && <Spinner />;

    return (
        <LayoutAdmin>
            <div className='p-5 flex flex-col items-center gap-5'>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg'>
                    <h2 className='font-bold text-xl text-gray-400 text-start'>Crear Cápsulas de Aprendizaje</h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white'>
                    {showLoading()}
                    {signInForm()}
                </div>
            </div>
        </LayoutAdmin>
    );
};

export default AddMicrolearning;
