import { ArcElement, Chart as ChartJS, Legend, Title, Tooltip } from 'chart.js';
import { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { FaCheckCircle, FaTimesCircle } from 'react-icons/fa';
import { getLessons } from '../../api/apiCallsAdmin';
import { getCompleteLearn } from '../../api/apiCallsUser';
import { errorStatus } from '../../api/errors';
import Navbar from '../../components/Navbar/Navbar';
import type { Lesson, Module } from '../../types/api';
import { alertApiError } from '../../utils/alerts';

// Chart.js 4 only bundles the parts that are registered
ChartJS.register(ArcElement, Legend, Title, Tooltip);

const Progress = () => {
    const [lessons, setLessons] = useState<Lesson<Module>[]>([]);
    const [completeLesson, setCompleteLesson] = useState<string[]>([]);

    useEffect(() => {
        const loadLessons = async () => {
            try {
                const res = await getLessons();
                setLessons(res);
                loadCompleteLearn();
            } catch (error) {
                // an expired session (401) is handled by the API client
                if (errorStatus(error) !== 401) {
                    alertApiError(error, 'No se cargaron las lecciones. Intente de nuevo.');
                }
            }
        };

        const loadCompleteLearn = async () => {
            try {
                const res = await getCompleteLearn();
                setCompleteLesson(res.lesson);
            } catch {
                // an expired session (401) is handled by the API client
            }
        };

        loadLessons();
    }, []);

    const data = {
        labels: ['Completado', 'Por completar'],
        datasets: [
            {
                label: 'Net sales',
                data: [completeLesson.length, lessons.length - completeLesson.length],
                parsing: {
                    yAxisKey: 'net',
                },
                backgroundColor: ['#3FB42F', '#F74D4D'],
                borderColor: ['#000'],
                hoverOffset: 4,
            },
        ],
    };

    const optionsDaughnut = {
        maintainAspectRatio: false,
        plugins: {
            title: {
                display: false,
                text: 'Lecciones Completadas',
                padding: {
                    top: 10,
                    bottom: 30,
                },
                fullSize: true,
            },
        },
    };

    return (
        <div className='w-full min-h-screen font-sans text-gray-900 dark:bg-gray-800'>
            <Navbar activeMenu='Progress' />

            <div className='flex flex-wrap-reverse gap-y-24 justify-between py-12 px-6 mx-auto max-w-(--breakpoint-xl) sm:px-8 md:px-12 lg:px-16 xl:px-24 dark:text-white'>
                <div className='w-full flex flex-col gap-9'>
                    <h2 className='font-bold text-2xl text-center'>Avance de las Lecciones</h2>

                    <div className='w-full flex flex-col lg:flex-row'>
                        <div className='relative w-full lg:w-1/2 flex justify-center'>
                            <div className='w-72 h-72 lg:w-96 lg:h-96'>
                                <Doughnut data={data} height={400} width={600} options={optionsDaughnut} />
                            </div>
                        </div>

                        <div className='w-full lg:w-1/2'>
                            <table className='table-auto w-full text-sm text-left text-gray-500 dark:text-gray-400'>
                                <thead className='text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400'>
                                    <tr>
                                        <th scope='col' className='py-3 px-6'>
                                            # de Módulo
                                        </th>
                                        <th scope='col' className='py-3 px-6'>
                                            Lecciones
                                        </th>
                                        <th scope='col' className='py-3 px-6'>
                                            Completado
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lessons.map((lesson) => (
                                        <tr
                                            key={lesson._id}
                                            className='bg-white border-b dark:bg-gray-800 dark:border-gray-700'
                                        >
                                            <th
                                                scope='row'
                                                className='py-4 px-6 font-medium text-gray-900 whitespace-nowrap dark:text-white'
                                            >
                                                {lesson.module?.number ?? 'Próximamente'}
                                            </th>
                                            <td className='py-4 px-6'>{lesson.name}</td>
                                            {completeLesson.includes(lesson._id) ? (
                                                <td className='py-4 px-6 text-green-700'>
                                                    <FaCheckCircle />
                                                </td>
                                            ) : (
                                                <td className='py-4 px-6 text-red-700'>
                                                    <FaTimesCircle />
                                                </td>
                                            )}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Progress;
