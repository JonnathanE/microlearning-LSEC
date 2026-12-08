import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Lesson, Microlearning, Module } from '../../types/api';
import { requiredString } from '../../utils/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'react-router';
import { updateMicrolearning, getLessons, getMicrolearningById } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';
import Spinner from '../../components/Spinner/Spinner';
import UpdateImage from '../../components/UpdateImage/UpdateImage';
import UpdateGif from '../../components/UpdateGif/UpdateGif';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const UpdateMicrolearning = () => {

    const [lessons, setLessons] = useState<Lesson<Module>[]>([]);
    const [singleLesson, setSingleLeson] = useState<Lesson | null>(null);
    const [microlearning, setMicrolearning] = useState<Microlearning<Lesson> | null>(null);
    const [loading, setLoading] = useState(false);

    // get param moduleId for url
    const { microId } = useParams();

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        title: requiredString('El nombre de la lección es requerido'),
        lesson: requiredString('Debe de elegir un módulo'),
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    type FormValues = z.output<typeof schema>;

    // submit method
    const clickSubmit = (data: FormValues) => {
        MySwal.fire({
            title: <p>¿Quieres guardar los cambios?</p>,
            showCancelButton: true,
            confirmButtonText: `Guardar cambios`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                try {
                    if (!microlearning) return;
                    await updateMicrolearning(microlearning._id, data);
                    setLoading(false);
                    MySwal.fire('¡El Microcontenido se actualizó correctamente!', '', 'success');
                } catch (error) {
                    setLoading(false);
                    MySwal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: apiErrorMessage(error, 'Hubo un error al actualizar los datos. Intente de nuevo.')
                    })
                }
            }
        })
    }

    const allLesons = async () => {
        try {
            const res = await getLessons();
            setLessons(res);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Hubo un error al actualizar los datos. Intente de nuevo.')
            })
        }
    }

    const loadSingleMicrolearning = async (microId: string) => {
        try {
            const res = await getMicrolearningById(microId)
            setMicrolearning(res);
            setSingleLeson(res.lesson);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Hubo un error al cargar los datos. Intente de nuevo')
            })

        }
    }

    useEffect(() => {
        allLesons();
        loadSingleMicrolearning(microId!);
    }, [])

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    // form structure
    const lessonForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4 sm:px-9' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label>Título del Microcontenio</label>
                <input type="text" {...register('title')} defaultValue={microlearning?.title} className='dark:bg-gray-800' data-testid='inputTitle' />
                {errors.title && errorValidator(errors.title.message)}
            </div>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label>Lección</label>
                <select {...register('lesson')} className='dark:bg-gray-800' >
                    <option value={singleLesson?._id ?? ''}>{singleLesson?.name ?? 'Seleccione un módulo'}</option>
                    {lessons && lessons.map((c, i) => (
                        <option key={i} value={c._id}>{c.name}</option>
                    ))}
                </select>
                {errors.lesson && errorValidator(errors.lesson.message)}
            </div>
            {/* <NavLink to='/admin/dashboard'>
                <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
            </NavLink> */}
            <input type='submit' className="w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value='Actualizar' />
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
                    <h2 className='font-bold text-xl text-gray-600 dark:text-gray-400 text-start'>Actualizar Cápsula: <span className='text-bookmark-cyan-500'>{microlearning?.title}</span></h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white flex flex-col sm:flex-row gap-2'>
                    {showLoading()}
                    <div className='flex-1 flex-col'>
                        {microlearning && <UpdateImage content={microlearning} />}
                        {microlearning && <UpdateGif content={microlearning} />}
                    </div>
                    <div className='flex-1 border p-2'>
                        {lessonForm()}
                    </div>
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default UpdateMicrolearning;