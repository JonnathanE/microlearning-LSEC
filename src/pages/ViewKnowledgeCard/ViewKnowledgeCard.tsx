import { useCallback, useEffect, useState } from 'react';
import { NavLink, useParams } from 'react-router';
import { getCardById } from '../../api/apiCallsAdmin';
import ShowImage from '../../components/ShowImage/ShowImage';
import type { Card, Lesson } from '../../types/api';
import { alertApiError } from '../../utils/alerts';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';

const ViewKnowledgeCard = () => {
    const [card, setCard] = useState<Card<Lesson> | null>(null);
    const [lesson, setLesson] = useState<Lesson | null>(null);

    // get param moduleId for url
    const { cardId } = useParams();

    const loadSingleCard = useCallback(async () => {
        if (!cardId) return;
        try {
            const res = await getCardById(cardId);
            setCard(res);
            setLesson(res.lesson);
        } catch (error) {
            alertApiError(error, 'Hubo un error al cargar los datos. Intente de nuevo');
        }
    }, [cardId]);

    useEffect(() => {
        loadSingleCard();
    }, [loadSingleCard]);

    const cardLayoud = (card: Card<Lesson>) => (
        <div className='w-full flex flex-col lg:flex-row justify-around'>
            <div className='w-4/12 flex flex-col gap-3 items-center justify-center'>
                <p className='font-bold'>Gif de la lengua de seña:</p>
                <ShowImage name={card.correctAnswer} url={card.gif_url?.url} />
            </div>
            <div className='w-3/5'>
                <div className='p-5 border rounded-xl flex flex-col gap-3'>
                    <h3 className='font-bold text-bookmark-cyan-500 text-center'>{card.question}</h3>
                    <div>
                        <p className='font-bold'>Restpuesta correcta:</p>
                        <p>{card.correctAnswer}</p>
                    </div>
                    <div>
                        <p className='font-bold'>Restpuesta incorrecta:</p>
                        <p>{card.wrongAnswer}</p>
                    </div>
                    <div>
                        <p className='font-bold'>Nombre de la lección:</p>
                        <p>{lesson?.name ?? 'No asignado'}</p>
                    </div>
                    <NavLink to={`/admin/card/update/${card._id}`}>
                        <button
                            type='button'
                            className='w-52 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer'
                        >
                            Modificar Prueba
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
                        Ver información de la Tarjeta de Aprendizaje
                    </h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white flex flex-col sm:flex-row gap-2'>
                    {card && cardLayoud(card)}
                </div>
            </div>
        </LayoutAdmin>
    );
};

export default ViewKnowledgeCard;
