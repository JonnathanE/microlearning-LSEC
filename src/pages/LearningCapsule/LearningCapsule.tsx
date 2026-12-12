import { keepPreviousData, skipToken, useQuery } from '@tanstack/react-query';
import { lazy, Suspense, useState } from 'react';
import { AiOutlineClose } from 'react-icons/ai';
import { FaAngleLeft, FaAngleRight, FaGraduationCap } from 'react-icons/fa';
import { Navigate, NavLink, useParams } from 'react-router';
import { addCompleteLearn, getAllLearnContent } from '../../api/apiCallsUser';
import { apiErrorMessage, errorStatus } from '../../api/errors';
import Alert from '../../components/Alert/Alert';
import Backdrops from '../../components/Backdrops/BackdropTW';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import { alertError } from '../../utils/alerts';

const ShowImage = lazy(() => import('../../components/ShowImage/ShowImage'));

const LearningCapsule = () => {
    const { lessonId } = useParams();

    const [redirectToReferrer, setRedirectToReferrer] = useState(false);
    const [currentSlide, setCurrentSlide] = useState(0);

    const { data, error, isFetching } = useQuery({
        queryKey: ['learnAll', lessonId],
        queryFn: lessonId ? () => getAllLearnContent(lessonId) : skipToken,
        placeholderData: keepPreviousData,
        staleTime: 5000,
        refetchOnWindowFocus: false,
    });
    const items = data ?? [];

    const nextContent = () => {
        setCurrentSlide((old) => (old < items.length - 1 ? old + 1 : old));
    };

    const backContent = () => {
        setCurrentSlide((old) => Math.max(old - 1, 0));
    };

    const redirectLearn = () => {
        setRedirectToReferrer(true);
    };

    const redirectLearnFinal = async () => {
        if (!lessonId) return;
        try {
            await addCompleteLearn(lessonId);
            setRedirectToReferrer(true);
        } catch (error) {
            // an expired session (401) is handled by the API client
            if (errorStatus(error) !== 401) {
                alertError(apiErrorMessage(error), 'No se pudo guardar el progreso');
            }
        }
    };

    const redirectUser = () => {
        if (redirectToReferrer) {
            return <Navigate to='/learn' replace />;
        }
    };

    const progress = () => (
        <div className='flex flex-col'>
            {items.length > 0 && (
                <>
                    <p className='text-center'>
                        {currentSlide + 1} de {items.length}
                    </p>
                    <div className='flex items-center'>
                        <button
                            type='button'
                            className='w-6 h-6 mr-2 hover:-translate-y-1 hover:shadow-2xl transition-all duration-300'
                            aria-label='Close'
                            onClick={() => redirectLearn()}
                        >
                            <AiOutlineClose className='w-6 h-6' />
                        </button>
                        <div className='w-full'>
                            {/* <Progress value={page} max={data?.totalDocs} /> */}
                            <ProgressBar value={((currentSlide + 1) * 100) / items.length} />
                        </div>
                    </div>
                </>
            )}
        </div>
    );

    // show backend error alert
    const showError = () => (
        <Alert severity='error'>
            <div className='flex flex-col gap-2'>
                <span>Hubo un error al cargar los datos. Intente de nuevo.</span>
                <NavLink
                    to='/learn'
                    className='flex justify-center items-center gap-2 w-full sm:w-48 h-11 px-8 font-medium border border-red-700 rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300'
                >
                    <FaGraduationCap /> Ir a Lecciones
                </NavLink>
            </div>
        </Alert>
    );

    const showMessageNoContent = () => (
        <Alert severity='info'>
            <div className='flex flex-col gap-2'>
                <span>Lo sentimos, todavía no hay contenido para esta lección.</span>
                <NavLink
                    to='/learn'
                    className='flex justify-center items-center gap-2 w-full sm:w-48 h-11 px-8 font-medium border border-blue-700 rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300'
                >
                    <FaGraduationCap /> Ir a Lecciones
                </NavLink>
            </div>
        </Alert>
    );

    return (
        <div
            id='works'
            className='w-screen h-screen relative flex flex-col overflow-x-hidden font-sans text-gray-900 dark:bg-gray-800 dark:text-white'
        >
            {redirectUser()}
            {isFetching && <Backdrops />}

            <div className='w-screen py-3 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24 '>
                {items.length === 0 && showMessageNoContent()}
                {error && showError()}
                {progress()}
            </div>

            <div className='relative'>
                <div
                    id='slider'
                    className='h-screen sm:h-[350px] flex absolute left-0 transition duration-1000 ease-out'
                    style={{ transform: `translateX(-${currentSlide * 100}vw)` }}
                >
                    {items.length > 0 &&
                        items.map((d) => (
                            <div key={d._id} className='w-screen flex items-center justify-center'>
                                <div id='item' className='w-screen h-full flex flex-col items-center'>
                                    <h2 className='text-center font-bold text-3xl'>{d.title}</h2>
                                    <div className='w-full flex flex-col sm:flex-row items-center justify-center sm:justify-around gap-2  sm:gap-8 py-3 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24'>
                                        <Suspense fallback={<div>Loading...</div>}>
                                            <ShowImage
                                                styles='w-32 h-32 sm:w-72 sm:h-72 rounded-lg'
                                                name={d.title}
                                                url={d.image_url?.url}
                                                alternative='Cargando Imagen ...'
                                            />
                                        </Suspense>
                                        <Suspense fallback={<div>Loading...</div>}>
                                            <ShowImage
                                                styles='w-72 h-72 sm:w-96 sm:h-96'
                                                name={d.title}
                                                url={d.gif_url?.url}
                                                alternative='Cargando Gif ...'
                                            />
                                        </Suspense>
                                    </div>
                                </div>
                            </div>
                        ))}
                </div>
            </div>

            <div className='fixed bottom-0 w-full h-28 border-t-2 dark:border-gray-700 bg-white dark:bg-gray-800 py-1 px-6 mx-auto sm:px-8 md:px-12 lg:px-16 xl:px-24'>
                <div className='w-full h-full relative flex flex-col sm:flex-row gap-2 items-center justify-between'>
                    {currentSlide !== 0 && (
                        <button
                            type='button'
                            className='flex justify-center items-center gap-2 w-full sm:w-44 h-13 px-8 bg-bookmark-cyan-500 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300'
                            onClick={() => backContent()}
                        >
                            <FaAngleLeft /> Atrás
                        </button>
                    )}

                    {currentSlide === 0 && (
                        <NavLink
                            to='/learn'
                            className='flex justify-center items-center gap-2 w-full sm:w-56 h-13 px-8 bg-red-700 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-xl transition-shadow duration-300'
                        >
                            <FaGraduationCap /> Ir a Lecciones
                        </NavLink>
                    )}

                    {currentSlide < items.length - 1 && (
                        <button
                            type='button'
                            className='flex justify-center items-center gap-2 w-full sm:w-44 h-13 px-8 bg-bookmark-cyan-500 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300'
                            onClick={() => nextContent()}
                        >
                            Siguiente <FaAngleRight />
                        </button>
                    )}
                    {currentSlide === items.length - 1 && (
                        <button
                            type='button'
                            onClick={() => redirectLearnFinal()}
                            className='flex justify-center items-center gap-2 w-full sm:w-56 h-13 px-8 bg-green-600 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300'
                        >
                            <FaGraduationCap /> Terminar lección
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default LearningCapsule;
