import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { updateMicrolearningGif } from '../../api/apiCallsAdmin';
import type { Lesson, Microlearning } from '../../types/api';
import { alertApiError, alertSuccess, confirmSave } from '../../utils/alerts';
import { IMAGE_ACCEPT, imageFile } from '../../utils/imageFile';
import ShowImage from '../ShowImage/ShowImage';
import Spinner from '../Spinner/Spinner';

const UpdateImage = ({ content }: { content: Pick<Microlearning<Lesson>, '_id' | 'gif_url'> }) => {
    const [loading, setLoading] = useState(false);

    // zod schema to validate inputs
    const schema = z.object({
        gif: imageFile('el GIF'),
    });

    // initialize the React Hook Form methods
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(schema),
    });
    type FormValues = z.output<typeof schema>;

    // submit icon method
    const clickSubmitIcon = async (data: FormValues) => {
        const formData = new FormData();
        formData.append('gif', data.gif);
        if (!(await confirmSave())) return;
        setLoading(true);
        try {
            await updateMicrolearningGif(content._id, formData);
            setLoading(false);
            alertSuccess('¡El Gif se actualizó correctamente!');
            reset();
        } catch (error) {
            setLoading(false);
            alertApiError(error, 'Hubo un error al actualizar el gif. Intente de nuevo.');
        }
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => <p style={{ color: '#ff0000' }}>{messageError}</p>;

    const imageForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmitIcon)}>
            <div className='w-full flex flex-col'>
                <label htmlFor='gifFile'>Gif de la lengua de señas</label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('gif')} id='gifFile' />
                {errors.gif && errorValidator(errors.gif.message)}
            </div>
            <input
                type='submit'
                className='w-40 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer'
                value='Actualizar Gif'
            />
        </form>
    );

    // shows loading when submit is executing
    const showLoading = () => loading && <Spinner />;

    return (
        <div className='w-full flex flex-col items-center border p-3'>
            {showLoading()}
            <div className='w-[250px] h-[250px] flex items-center justify-center overflow-hidden object-cover bg-slate-400'>
                <ShowImage url={content.gif_url?.url} styles='w-[250px] h-[250px]' name='capsula gif' />
            </div>
            {imageForm()}
        </div>
    );
};

export default UpdateImage;
