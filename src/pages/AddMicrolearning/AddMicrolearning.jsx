import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { requiredString } from '../../utils/validation';
import { imageFile, IMAGE_ACCEPT } from '../../utils/imageFile';
import { zodResolver } from '@hookform/resolvers/zod';
// import { NavLink } from 'react-router';
import { addMicrolearning, getLessons } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';
import Spinner from '../../components/Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const AddMicrolearning = () => {

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(false);

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        title: requiredString('El nombre de la lección es requerido'),
        lesson: requiredString('Debe de elegir un módulo'),
        image: imageFile('la imagen'),
        gif: imageFile('el GIF')
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });

    // submit method
    const clickSubmit = async data => {
        setLoading(true);
        let formData = new FormData();
        formData.append('title', data.title);
        formData.append('lesson', data.lesson);
        formData.append('image', data.image[0]);
        formData.append('gif', data.gif[0]);
        try {
            await addMicrolearning(formData);
            setLoading(false);
            MySwal.fire('¡Microcontenido creado con éxito!', '', 'success');
            reset({
                title: '',
                lesson: 'Selecciona una lección',
                image: '',
                gif: ''
            });
        } catch (error) {
            setLoading(false);
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Hubo un error al crear el microcontenido. Intente de nuevo')
            })
        }
    };

    const init = async () => {
        try {
            const res = await getLessons();
            setLessons(res);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'No se cargaron las lecciones. Intente de nuevo.')
            })
        }
    }

    useEffect(() => {
        init();
    }, [])

    // shows the validation error of the inputs
    const errorValidator = (messageError) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    // form structure
    const signInForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Título de la Cápsulas de Aprendizaje</label>
                <input type="text" {...register('title')} className='dark:bg-gray-800' data-testid='inputTitle' />
                {errors.title && errorValidator(errors.title.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Lección</label>
                <select type='text' {...register('lesson')} className='dark:bg-gray-800' >
                    <option value=''>Selecciona una Lección</option>
                    {lessons && lessons.map((c, i) => (
                        <option key={i} value={c._id}>{c.name}</option>
                    ))}
                </select>
                {errors.lesson && errorValidator(errors.lesson.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor="imageFile">Imágen representativa
                </label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('image')} id='imageFile' className='dark:bg-gray-800' />
                {errors.image && errorValidator(errors.image.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label htmlFor="gifFile">Gif
                </label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('gif')} id='gifFile' className='dark:bg-gray-800' />
                {errors.gif && errorValidator(errors.gif.message)}
            </div>
            {/* <NavLink to='/admin/dashboard'>
                <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
            </NavLink> */}
            <input type='submit' className="w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value='Crear' />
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
                    <h2 className='font-bold text-xl text-gray-400 text-start'>Crear Cápsulas de Aprendizaje</h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white'>
                    {showLoading()}
                    {signInForm()}
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default AddMicrolearning;