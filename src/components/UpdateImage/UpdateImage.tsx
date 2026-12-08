import { useState } from 'react';
import type { Lesson, Microlearning } from '../../types/api';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { imageFile, IMAGE_ACCEPT } from '../../utils/imageFile';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateMicrolearningImage } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import Spinner from '../Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import ShowImage from '../ShowImage/ShowImage';

const UpdateImage = ({ content }: { content: Pick<Microlearning<Lesson>, '_id' | 'image_url'> }) => {

    const [loading, setLoading] = useState(false);

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        image: imageFile('la imagen')
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    type FormValues = z.output<typeof schema>;

    // submit icon method
    const clickSubmitIcon = (data: FormValues) => {
        const formData = new FormData();
        formData.append('image', data.image);
        MySwal.fire({
            title: <p>¿Quieres guardar los cambios?</p>,
            showCancelButton: true,
            confirmButtonText: `Guardar cambios`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                try {
                    await updateMicrolearningImage(content._id, formData)
                    setLoading(false);
                    MySwal.fire('¡La imágen se actualizó correctamente!', '', 'success');
                    reset();
                } catch (error) {
                    setLoading(false);
                    MySwal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: apiErrorMessage(error, 'Hubo un error al actualizar la imágen. Intente de nuevo.')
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
                <label htmlFor="imageFile">Imágen Representativa
                </label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('image')} id='imageFile' className='form-control' />
                {errors.image && errorValidator(errors.image.message)}
            </div>
            <input type='submit' className="w-40 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value='Actualizar Imagen' />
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
            <div className='w-[150px] h-[150px] flex items-center justify-center overflow-hidden object-cover bg-slate-400'>
                <ShowImage url={content.image_url?.url} styles='w-[150px] h-[150px]' name='capsula icon' />
            </div>
            {imageForm()}
        </div>
    )
}

export default UpdateImage;