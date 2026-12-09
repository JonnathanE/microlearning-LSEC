import { useCallback, useEffect, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { getLessonsHome } from '../../api/apiCallsUser';
import type { Lesson } from '../../types/api';

interface SectionProps {
    moduleId: string;
    /** ids of the lessons the student completed */
    completeLesson: string[];
}

const Section = ({ moduleId, completeLesson }: SectionProps) => {
    const [lessons, setLessons] = useState<Lesson[] | null>(null);
    const [loadError, setLoadError] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();
    const previusObjectUrl = (location.state as { from?: string } | null)?.from;

    const loadLessons = useCallback(async () => {
        try {
            const res = await getLessonsHome(moduleId);
            setLessons(res);
        } catch {
            setLoadError(true);
        }
    }, [moduleId]);

    const clicKLesson = (lessonId: string) => {
        navigate(previusObjectUrl || `/learn/${lessonId}`);
    };

    const clicKPractice = (lessonId: string) => {
        navigate(previusObjectUrl || `/learn/practice/${lessonId}`);
    };

    useEffect(() => {
        loadLessons();
    }, [loadLessons]);

    return (
        <div className='flex flex-row flex-wrap justify-around'>
            {loadError && <p className='dark:text-white'>No se cargaron las lecciones de este módulo.</p>}
            {lessons?.map((lesson) => (
                <div key={lesson._id} className='w-32 mb-10 flex flex-col items-center gap-1'>
                    <button
                        type='button'
                        className='w-28 h-32 flex flex-col items-center justify-center'
                        onClick={() => clicKLesson(lesson._id)}
                    >
                        <span
                            className={`w-[72px] h-[72px] flex items-center justify-center rounded-full overflow-hidden object-cover ${completeLesson.includes(lesson._id) ? 'bg-green-600' : 'bg-gray-400'}`}
                        >
                            {/* the lesson name below already labels the button */}
                            <img src={lesson.icon_url?.url} alt='' className='w-[55px] h-[55px] object-cover' />
                        </span>
                        <span className='block wrap-break-word font-bold text-center dark:text-white'>
                            {lesson.name}
                        </span>
                    </button>
                    <button
                        type='button'
                        className='px-2 py-1 rounded-2xl text-white font-bold bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400'
                        onClick={() => clicKLesson(lesson._id)}
                        data-testid='btn-user-learn'
                    >
                        Aprender
                    </button>
                    <button
                        type='button'
                        className={
                            completeLesson.includes(lesson._id)
                                ? `px-2 py-1 rounded-2xl text-white font-bold bg-green-600 hover:bg-green-500`
                                : `px-2 py-1 rounded-2xl text-white font-bold bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400`
                        }
                        onClick={() => clicKPractice(lesson._id)}
                        data-testid='btn-user-practice'
                    >
                        Practicar
                    </button>
                </div>
            ))}
        </div>
    );
};

export default Section;
