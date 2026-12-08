import { useState } from 'react';
import type { Lesson, Microlearning } from '../../types/api';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { imageFile, IMAGE_ACCEPT } from '../../utils/imageFile';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateMicrolearningGif } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import Spinner from '../Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import ShowImage from '../ShowImage/ShowImage';

const UpdateImage = ({ content }: { content: Pick<Microlearning<Lesson>, '_id' | 'gif_url'> }) => {

    const [loading, setLoading] = useState(false);

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        gif: imageFile('el GIF')
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    type FormValues = z.output<typeof schema>;

    // submit icon method
    const clickSubmitIcon = (data: FormValues) => {
        const formData = new FormData();
        formData.append('gif', data.gif);
        MySwal.fire({
            title: <p>¿Quieres guardar los cambios?</p>,
            showCancelButton: true,
            confirmButtonText: `Guardar cambios`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                try {
                    await updateMicrolearningGif(content._id, formData);
                    setLoading(false);
                    MySwal.fire('¡El Gif se actualizó correctamente!', '', 'success');
                    reset();
                } catch (error) {
                    setLoading(false);
                    MySwal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: apiErrorMessage(error, 'Hubo un error al actualizar el gif. Intente de nuevo.')
                    })
                }
            }
        })
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    const imageForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmitIcon)}>
            <div className='w-full flex flex-col'>
                <label htmlFor="gifFile">Gif de la lengua de señas
                </label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('gif')} id='gifFile' />
                {errors.gif && errorValidator(errors.gif.message)}
            </div>
            <input type='submit' className="w-40 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value="Actualizar Gif" />
        </form>
    )

    // shows loading when submit is executing
    const showLoading = () =>
        loading && (
            <Spinner />
        )

    return (
        <div className='w-full flex flex-col items-center border p-3'>
            {showLoading()}
            <div className='w-[250px] h-[250px] flex items-center justify-center overflow-hidden object-cover bg-slate-400'>
                <ShowImage url={content.gif_url?.url} styles='w-[250px] h-[250px]' name='capsula gif' />
            </div>
            {imageForm()}
        </div>
    )
}

export default UpdateImage;