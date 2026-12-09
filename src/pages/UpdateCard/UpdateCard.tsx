import { zodResolver } from '@hookform/resolvers/zod';
import { useCallback, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useParams } from 'react-router';
import { z } from 'zod';
import { getCardById, getLessons, updateCard } from '../../api/apiCallsAdmin';
import Spinner from '../../components/Spinner/Spinner';
import UpdateGifCard from '../../components/UpdateGifCard/UpdateGifCard';
import type { Card, Lesson, Module } from '../../types/api';
import { alertApiError, alertSuccess, confirmSave } from '../../utils/alerts';
import { requiredString } from '../../utils/validation';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const UpdateCard = () => {
    const [lessons, setLessons] = useState<Lesson<Module>[]>([]);
    const [singleLesson, setSingleLesson] = useState<Lesson | null>(null);
    const [card, setCard] = useState<Card<Lesson> | null>(null);
    const [loading, setLoading] = useState(false);

    // get param moduleId for url
    const { cardId } = useParams();

    // zod schema to validate inputs
    const schema = z.object({
        question: requiredString('Requiere ingresar una pregunta'),
        lesson: requiredString('Debe de elegir una lección'),
        correctAnswer: requiredString('Requiere ingresar la respuesta correcta a evaluar'),
        wrongAnswer: requiredString('Requiere ingresar la respuesta incorrecta a evaluar'),
    });

    // initialize the React Hook Form methods
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });
    type FormValues = z.output<typeof schema>;

    // submit method
    const clickSubmit = async (data: FormValues) => {
        if (!(await confirmSave())) return;
        setLoading(true);
        try {
            if (!card) return;
            await updateCard(card._id, data);
            setLoading(false);
            alertSuccess('¡La tarjeta se actualizó correctamente!');
        } catch (error) {
            setLoading(false);
            alertApiError(error, 'Hubo un error al actualizar los datos. Intente de nuevo.');
        }
    };

    const allLessons = useCallback(async () => {
        try {
            const res = await getLessons();
            setLessons(res);
        } catch (error) {
            alertApiError(error, 'Hubo un error al cargar las lecciones. Intente de nuevo.');
        }
    }, []);

    const loadSingleCard = useCallback(async () => {
        if (!cardId) return;
        try {
            const res = await getCardById(cardId);
            setCard(res);
            setSingleLesson(res.lesson);
        } catch (error) {
            alertApiError(error, 'Hubo un error al cargar los datos. Intente de nuevo.');
        }
    }, [cardId]);

    useEffect(() => {
        allLessons();
        loadSingleCard();
    }, [allLessons, loadSingleCard]);

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => <p style={{ color: '#ff0000' }}>{messageError}</p>;

    // form structure
    const cardForm = () => (
        <form
            className='flex flex-col gap-6 justify-center items-center mb-4 sm:px-9'
            onSubmit={handleSubmit(clickSubmit)}
        >
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label htmlFor='question'>Pregunta</label>
                <input
                    type='text'
                    id='question'
                    {...register('question')}
                    defaultValue={card?.question}
                    className='dark:bg-gray-800'
                    data-testid='inputQuestion'
                />
                {errors.question && errorValidator(errors.question.message)}
            </div>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label htmlFor='lesson'>Lección</label>
                <select id='lesson' {...register('lesson')} className='dark:bg-gray-800'>
                    <option value={singleLesson?._id ?? ''}>{singleLesson?.name ?? 'Seleccione un módulo'}</option>
                    {lessons?.map((c) => (
                        <option key={c._id} value={c._id}>
                            {c.name}
                        </option>
                    ))}
                </select>
                {errors.lesson && errorValidator(errors.lesson.message)}
            </div>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label htmlFor='correctAnswer'>Respuesta correcta</label>
                <input
                    type='text'
                    id='correctAnswer'
                    {...register('correctAnswer')}
                    defaultValue={card?.correctAnswer}
                    className='dark:bg-gray-800'
                    data-testid='inputCorrectAnswer'
                />
                {errors.correctAnswer && errorValidator(errors.correctAnswer.message)}
            </div>
            <div className='w-full lg:w-5/6 flex flex-col'>
                <label htmlFor='wrongAnswer'>Respuesta incorrecta</label>
                <input
                    type='text'
                    id='wrongAnswer'
                    {...register('wrongAnswer')}
                    defaultValue={card?.wrongAnswer}
                    className='dark:bg-gray-800'
                    data-testid='inputWrongAnswer'
                />
                {errors.wrongAnswer && errorValidator(errors.wrongAnswer.message)}
            </div>
            {/* <NavLink to='/admin/dashboard'>
                <button type='button' className="btn btn-danger ms-4 me-4">Regresar</button>
            </NavLink> */}
            <input
                type='submit'
                className='w-36 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer'
                value='Actualizar'
            />
        </form>
    );

    // shows loading when submit is executing
    const showLoading = () => loading && <Spinner />;

    return (
        <LayoutAdmin>
            <div className='p-5 flex flex-col items-center gap-5'>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg'>
                    <h2 className='font-bold text-xl text-gray-600 dark:text-gray-400 text-start'>
                        Actualizar Tarjeta de Aprendizaje
                    </h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white flex flex-col sm:flex-row gap-2'>
                    {showLoading()}
                    <div className='flex-1 flex-col'>{card && <UpdateGifCard content={card} />}</div>
                    <div className='flex-1 border p-2'>{cardForm()}</div>
                </div>
            </div>
        </LayoutAdmin>
    );
};

export default UpdateCard;
