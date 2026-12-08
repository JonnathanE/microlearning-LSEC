import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import type { Lesson, Module } from '../../types/api';
import { requiredString } from '../../utils/validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useParams } from 'react-router';
import { getLessonById, updateLesson, getModules } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';
import Spinner from '../../components/Spinner/Spinner';
import UpdateIcon from '../../components/UpdateIcon/UpdateIcon';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const UpdateLesson = () => {

    const [modules, setModules] = useState<Module[]>([]);
    const [singleModule, setSingleModule] = useState<Module | null>(null);
    const [lesson, setLesson] = useState<Lesson<Module> | null>(null);
    const [loading, setLoading] = useState(false);

    // get param moduleId for url
    const { lessonId } = useParams();

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        name: requiredString('El nombre de la lección es requerido'),
        module: requiredString('Debe de elegir un módulo'),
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
                    if (!lesson) return;
                    await updateLesson(lesson._id, data);
                    setLoading(false);
                    MySwal.fire('¡La lección se actualizó correctamente!', '', 'success');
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

    const allModules = async () => {
        try {
            const res = await getModules();
            setModules(res);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Hubo un error al cargar los módulos. Intente de nuevo.')
            })
        }
    }

    const loadSingleLesson = async (lessonId: string) => {
        try {
            const res = await getLessonById(lessonId);
            setLesson(res);
            setSingleModule(res.module);
        } catch (error) {
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'No se cargaron los datos. Intente de nuevo.')
            })
        }
    }

    useEffect(() => {
        allModules();
        loadSingleLesson(lessonId!);
    }, [])

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    // form structure
    const lessonForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4 sm:px-9' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label>Nombre de la lección</label>
                <input type="text" {...register('name')} defaultValue={lesson?.name} className='dark:bg-gray-800' data-testid='inputName' />
                {errors.name && errorValidator(errors.name.message)}
            </div>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label>Módulo</label>
                <select {...register('module')} className='dark:bg-gray-800' >
                    <option value={singleModule?._id ?? ''}>{singleModule?.name ?? 'Seleccione un módulo'}</option>
                    {modules && modules.map((c, i) => (
                        <option key={i} value={c._id}>{c.name}</option>
                    ))}
                </select>
                {errors.module && errorValidator(errors.module.message)}
            </div>
            {/* <NavLink to='/admin/dashboard'>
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
                    <h2 className='font-bold text-xl text-gray-600 dark:text-gray-400 text-start'>Actualizar lección: <span className='text-bookmark-cyan-500'>{lesson?.name}</span></h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white flex flex-col sm:flex-row gap-2'>
                    {showLoading()}
                    <div className='flex-1 border p-2'>
                        {lesson && <UpdateIcon lesson={lesson} onUpdated={() => loadSingleLesson(lessonId!)} />}
                    </div>
                    <div className='flex-1 border p-2'>
                        {lessonForm()}
                    </div>
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default UpdateLesson;