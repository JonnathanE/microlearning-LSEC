import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import * as yup from 'yup';
import { imageFile, IMAGE_ACCEPT } from '../../utils/imageFile';
import { yupResolver } from '@hookform/resolvers/yup';
// import { NavLink } from 'react-router-dom';
import { getLessons, addCard } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import LayoutAdmin from '../LayoutAdmin/LayoutAdmin';
import Spinner from '../../components/Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

const AddCard = () => {

    const [lessons, setLessons] = useState([]);
    const [loading, setLoading] = useState(false);


    const MySwal = withReactContent(Swal)

    // yup schema to validate inputs
    const schema = yup.object().shape({
        question: yup.string().required('Necesita ingrear una pregunta de la tarjeta'),
        lesson: yup.string().ensure().required('Debe de elegir la lección a la que pertenece'),
        correctAnswer: yup.string().ensure().required('Debe de ingresar la respuesta correcta a evaluar'),
        wrongAnswer: yup.string().ensure().required('Debe de ingresar una respuesta incorrecta o alterantiva'),
        gif: imageFile('el GIF')
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: yupResolver(schema)
    });

    // submit method
    const clickSubmit = async data => {
        setLoading(true);
        let formData = new FormData();
        formData.append('question', data.question);
        formData.append('lesson', data.lesson);
        formData.append('correctAnswer', data.correctAnswer);
        formData.append('wrongAnswer', data.wrongAnswer);
        formData.append('gif', data.gif[0]);
        try {
            await addCard(formData);
            setLoading(false);
            MySwal.fire('¡Tarjeta creada con éxito!', '', 'success');
            reset({
                question: '',
                lesson: 'Selecciona una lección',
                correctAnswer: '',
                wrongAnswer: '',
                gif: ''
            });
        } catch (error) {
            setLoading(false);
            MySwal.fire({
                icon: 'error',
                title: 'Oops...',
                text: apiErrorMessage(error, 'Hubo un error al crear la tarjeta. Intente de nuevo.')
            })
        }
    };

    const loadLessons = async () => {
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
        loadLessons();
    }, [])

    // shows the validation error of the inputs
    const errorValidator = (messageError) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    // form structure
    const signInForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmit)}>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Pregunta</label>
                <input type="text" {...register('question')} className='dark:bg-gray-800' data-testid='inputQuestion' />
                {errors.question && errorValidator(errors.question.message)}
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
                <label>Restpuesta correcta</label>
                <input type="text" {...register('correctAnswer')} className='dark:bg-gray-800' data-testid='inputCorrectAnswer' />
                {errors.correctAnswer && errorValidator(errors.correctAnswer.message)}
            </div>
            <div className='w-full sm:w-2/5 flex flex-col'>
                <label>Respuesta incorrecta</label>
                <input type="text" {...register('wrongAnswer')} className='dark:bg-gray-800' data-testid='inputWrongAnswer' />
                {errors.wrongAnswer && errorValidator(errors.wrongAnswer.message)}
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
                    <h2 className='font-bold text-xl text-gray-400 text-start'>Crear Tarjetas de Aprendizaje</h2>
                </div>
                <div className='w-full p-3 bg-white dark:bg-gray-800 drop-shadow-lg dark:text-white'>
                    {showLoading()}
                    {signInForm()}
                </div>
            </div>
        </LayoutAdmin>
    )
}

export default AddCard;