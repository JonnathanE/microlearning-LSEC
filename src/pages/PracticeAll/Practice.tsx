import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { type ChangeEvent, lazy, Suspense, useMemo, useState } from 'react';
import { AiFillCheckCircle, AiFillCloseCircle, AiOutlineClose } from 'react-icons/ai';
import { FaGraduationCap } from 'react-icons/fa';
import { Navigate, NavLink, useParams } from 'react-router';
import { getAllCards } from '../../api/apiCallsUser';
import Alert from '../../components/Alert/Alert';
import Backdrops from '../../components/Backdrops/BackdropTW';
import ProgressBar from '../../components/ProgressBar/ProgressBar';
import { shuffle } from '../../utils/shuffle';

const ShowImage = lazy(() => import('../../components/ShowImage/ShowImage'));

const buttonCheckClass = (active: boolean) =>
    `flex justify-center items-center gap-3 w-full sm:w-44 h-13 px-8 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300 ${active ? 'bg-green-700 cursor-pointer' : 'bg-gray-500 cursor-not-allowed'}`;

type Answer = 'good' | 'bad' | 'noSelect';

const ANSWER_STYLES: Partial<Record<Answer, string>> = {
    good: 'text-green-700 bg-green-100 dark:bg-green-200 dark:text-green-800',
    bad: 'text-red-700 bg-red-100 dark:bg-red-200 dark:text-red-800',
};

const contentBottomClass = (answer: Answer = 'noSelect') =>
    `bottom-0 fixed w-screen flex flex-col sm:flex-row py-3 px-6 mx-auto sm:px-8 md:px-12 lg:px-16 xl:px-24 border-t-2 dark:border-gray-700 ${ANSWER_STYLES[answer] ?? 'bg-white dark:bg-gray-800'}`;

const Practice = () => {
    const { lessonId } = useParams();

    const [currentSlide, setCurrentSlide] = useState(0);
    const [redirectToReferrer, setRedirectToReferrer] = useState(false);
    const [selected, setSelected] = useState('');
    const [isSelected, setIsSelected] = useState(false);
    const [changeSlider, setChangeSlider] = useState(false);
    const [endAnswer, setEndAnswer] = useState<Answer>('noSelect');
    const [score, setScore] = useState(0);
    const [isFinish, setIsFinish] = useState(false);

    const { data, error, isFetching } = useQuery({
        queryKey: ['practiceAll', lessonId],
        queryFn: () => getAllCards(lessonId!),
        placeholderData: keepPreviousData,
        staleTime: 5000,
        refetchOnWindowFocus: false,
    });
    const items = data ?? [];

    // shuffled once per card, so the answers keep their place while the user selects one
    const answers = useMemo(() => data?.map((card) => shuffle([card.correctAnswer, card.wrongAnswer])) ?? [], [data]);

    const redirectLearn = () => {
        setRedirectToReferrer(true);
    };

    const onChangeValue = (event: ChangeEvent<HTMLInputElement>) => {
        setSelected(event.target.value);
        setIsSelected(true);
    };

    const onChangeSlide = () => {
        if (currentSlide < items.length - 1) {
            setCurrentSlide((old) => (old < items.length - 1 ? old + 1 : old));
            setIsSelected(false);
            setChangeSlider(false);
            setEndAnswer('noSelect');
        } else if (currentSlide === items.length - 1) {
            setIsFinish(true);
        }
    };

    const nextContent = () => {
        if (selected === '') {
        } else if (selected === items[currentSlide]?.correctAnswer) {
            setSelected('');
            setEndAnswer('good');
            setScore((old) => old + 1);
            setChangeSlider(true);
        } else if (selected === items[currentSlide]?.wrongAnswer) {
            setEndAnswer('bad');
            setChangeSlider(true);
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

    const redirectUser = () => {
        if (redirectToReferrer) {
            return <Navigate to='/learn' replace />;
        }
    };

    const showFinish = () => (
        <>
            <div className='w-screen h-full py-3 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24 flex items-center justify-center'>
                <div className='flex flex-col gap-10'>
                    <h2 className='font-bold text-center text-3xl'>
                        Obtuviste <span className='text-bookmark-cyan-500'>{score}</span> de{' '}
                        <span className='text-bookmark-cyan-500'>{items.length}</span> respuestas correctas.
                    </h2>
                    <span>Buen trabajo, sigue así</span>
                </div>
            </div>
            <div className={contentBottomClass()}>
                <div className='w-full h-full flex flex-col sm:flex-row gap-2 items-center justify-end'>
                    <NavLink
                        className='flex justify-center items-center gap-3 w-full sm:w-44 h-13 px-8 bg-green-700 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300 cursor-pointer'
                        to='/learn'
                    >
                        CONTINUAR
                    </NavLink>
                </div>
            </div>
        </>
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
        <>
            <div className='w-screen h-screen flex flex-col overflow-x-hidden font-sans text-gray-900 dark:bg-gray-800 dark:text-white'>
                {isFetching && <Backdrops />}
                {items.length === 0 && showMessageNoContent()}
                {error && showError()}
                {redirectUser()}

                {isFinish ? (
                    showFinish()
                ) : (
                    <>
                        <div className='w-screen py-3 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24 '>
                            {progress()}
                        </div>
                        <div className='relative h-screen'>
                            <div
                                id='slider'
                                className='h-screen sm:h-[350px] flex absolute left-0 transition duration-1000 ease-out'
                                style={{ transform: `translateX(-${currentSlide * 100}vw)` }}
                            >
                                {items.length > 0 && (
                                    <>
                                        {items.map((d, i) => (
                                            <div key={i} className='w-screen flex items-center justify-center'>
                                                <div id='item' className='w-screen h-full flex flex-col items-center'>
                                                    <h2 className='text-center font-bold text-3xl'>{d.question}</h2>
                                                    <div className='w-full flex flex-col items-center justify-center sm:justify-around gap-2  sm:gap-8 py-3 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24'>
                                                        <Suspense fallback={<div>Loading...</div>}>
                                                            <ShowImage
                                                                styles='w-60 h-60 sm:w-72 sm:h-72'
                                                                name={d.question}
                                                                url={d.gif_url?.url}
                                                                alternative='Cargando Gif ...'
                                                            />
                                                        </Suspense>
                                                        <div className='w w-full flex flex-col sm:flex-row items-center justify-around gap-1 flex-wrap'>
                                                            {answers[i]?.map((answer) => (
                                                                <label
                                                                    key={answer}
                                                                    className='flex justify-center items-center gap-2 w-full sm:w-72 h-13 px-8 cursor-pointer bg-bookmark-cyan-500 font-medium text-white rounded-xl whitespace-nowrap hover:shadow-primary transition-shadow duration-300'
                                                                >
                                                                    <input
                                                                        type='radio'
                                                                        name='answer'
                                                                        value={answer}
                                                                        onChange={onChangeValue}
                                                                        className='w-5 h-5 text-orange-500 bg-white rounded-sm border border-gray-400 focus:outline-hidden focus:ring-orange-500'
                                                                    />
                                                                    {answer}
                                                                </label>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </>
                                )}
                            </div>
                        </div>
                        <div className={contentBottomClass(endAnswer)}>
                            {endAnswer === 'good' && (
                                <div className='w-full flex gap-5 items-center'>
                                    <AiFillCheckCircle className='h-13 w-13 text-green-700' />
                                    <span className='font-bold text-lg text-green-700'>¡Excelente!</span>
                                </div>
                            )}
                            {endAnswer === 'bad' && (
                                <div className='w-full flex gap-5 items-center'>
                                    <AiFillCloseCircle className='h-13 w-13 text-red-700' />
                                    <div className='flex flex-col'>
                                        <span className='font-bold text-lg text-red-700'>
                                            ¡Ups! Respuesta Correcta:
                                        </span>
                                        <span className=' text-red-700'>{items[currentSlide]?.correctAnswer}</span>
                                    </div>
                                </div>
                            )}
                            <div className='w-full h-full flex flex-col sm:flex-row gap-2 items-center justify-end'>
                                {changeSlider ? (
                                    <button
                                        className={buttonCheckClass(isSelected)}
                                        disabled={!isSelected}
                                        onClick={() => onChangeSlide()}
                                    >
                                        CONTINUAR
                                    </button>
                                ) : (
                                    <button
                                        className={buttonCheckClass(isSelected)}
                                        disabled={!isSelected}
                                        onClick={() => nextContent()}
                                    >
                                        COMPROBAR
                                    </button>
                                )}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </>
    );
};

export default Practice;
