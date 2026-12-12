import { useCallback, useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router';
import { getLessonById } from '../../api/apiCallsAdmin';
import ShowImage from '../../components/ShowImage/ShowImage';
import type { Lesson, Module } from '../../types/api';
import { alertApiError } from '../../utils/alerts';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const ViewLesson = () => {
    const [lesson, setLesson] = useState<Lesson<Module> | null>(null);
    const [module, setModule] = useState<Module | null>(null);

    // get param moduleId for url
    const { lessonId } = useParams();

    const loadSingleLesson = useCallback(async () => {
        if (!lessonId) return;
        try {
            const res = await getLessonById(lessonId);
            setLesson(res);
            setModule(res.module);
        } catch (error) {
            alertApiError(error, 'No se encontraron los datos. Intente de nuevo.');
        }
    }, [lessonId]);

    useEffect(() => {
        loadSingleLesson();
    }, [loadSingleLesson]);

    const card = (lesson: Lesson<Module>) => (
        <div className='w-full flex flex-col lg:flex-row justify-around'>
            <div className='w-56 h-56'>
                <ShowImage styles='w-56 h-56' name={lesson.name} url={lesson.icon_url?.url} />
            </div>
            <div className='w-3/5'>
                <div className='p-5 border rounded-xl flex flex-col gap-3'>
                    <h3 className='font-bold text-bookmark-cyan-500 text-center'>{lesson.name}</h3>
                    <div>
                        <p className='font-bold'>Número de Módulo:</p>
                        <p>{module?.number ?? 'No asignado'}</p>
                    </div>
                    <div>
                        <p className='font-bold'>Nombre de Módulo:</p>
                        <p>{module?.name ?? 'No asignado'}</p>
                    </div>
                    <NavLink to={`/admin/lesson/update/${lesson._id}`}>
                        <button
                            type='button'
                            className='w-52 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer'
                        >
                            Modificar Lección
                        </button>
                    </NavLink>
                </div>
            </div>
        </div>
    );

    return (
        <LayoutAdmin>
            <div className='p-5 flex flex-col items-center gap-5'>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg'>
                    <h2 className='font-bold text-xl text-gray-600 dark:text-gray-400 text-start'>
                        Ver información de la lección
                    </h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white flex flex-col sm:flex-row gap-2'>
                    {lesson && card(lesson)}
                </div>
            </div>
        </LayoutAdmin>
    );
};

export default ViewLesson;
