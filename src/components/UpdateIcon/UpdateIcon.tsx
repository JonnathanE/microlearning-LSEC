import { useState } from 'react';
import type { Lesson, Module } from '../../types/api';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { imageFile, IMAGE_ACCEPT, MAX_ICON_SIZE } from '../../utils/imageFile';
import { zodResolver } from '@hookform/resolvers/zod';
import { updateLessonIcon } from '../../api/apiCallsAdmin';
import { apiErrorMessage } from '../../api/errors';
import ShowImage from '../ShowImage/ShowImage';
import Spinner from '../Spinner/Spinner';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';

// onUpdated reloads the lesson so the new icon_url is shown
interface UpdateIconProps {
    lesson: Pick<Lesson<Module>, '_id' | 'icon_url'>;
    onUpdated?: () => void;
}

const UpdateIcon = ({ lesson, onUpdated }: UpdateIconProps) => {

    const [loading, setLoading] = useState(false);

    const MySwal = withReactContent(Swal)

    // zod schema to validate inputs
    const schema = z.object({
        icon: imageFile('el ícono', MAX_ICON_SIZE)
    });

    // initialize the React Hook Form methods
    const { register, handleSubmit, reset, formState: { errors } } = useForm({
        resolver: zodResolver(schema)
    });
    type FormValues = z.output<typeof schema>;

    // submit icon method
    const clickSubmitIcon = (data: FormValues) => {
        const formData = new FormData();
        formData.append('icon', data.icon);
        MySwal.fire({
            title: <p>¿Quieres guardar los cambios?</p>,
            showCancelButton: true,
            confirmButtonText: `Guardar cambios`,
        }).then(async (result) => {
            if (result.isConfirmed) {
                setLoading(true);
                try {
                    await updateLessonIcon(lesson._id, formData)
                    setLoading(false);
                    MySwal.fire('¡El icono se actualizó correctamente!', '', 'success');
                    reset();
                    onUpdated?.();
                } catch (error) {
                    setLoading(false);
                    MySwal.fire({
                        icon: 'error',
                        title: 'Oops...',
                        text: apiErrorMessage(error, 'Hubo un error al actualizar el icono. Intente de nuevo')
                    })
                }
            }
        })
    };

    // shows the validation error of the inputs
    const errorValidator = (messageError: string | undefined) => (
        <p style={{ color: '#ff0000' }}>{messageError}</p>
    )

    const iconForm = () => (
        <form className='flex flex-col gap-6 justify-center items-center mb-4' onSubmit={handleSubmit(clickSubmitIcon)}>
            <div className='w-full flex flex-col'>
                <label htmlFor="iconFile">Actualizar icono
                </label>
                <input type='file' accept={IMAGE_ACCEPT} {...register('icon')} id='iconFile' className='form-control' />
                {errors.icon && errorValidator(errors.icon.message)}
            </div>
            <input type='submit' className="w-40 p-3 rounded-xl bg-bookmark-cyan-500 hover:bg-bookmark-cyan-400 text-white font-bold cursor-pointer" value="Actualizar Icono" />
        </form>
    )

    // shows loading when submit is executing
    const showLoading = () =>
        loading && (
            <Spinner />
        )

    return (
        <div className='w-full flex flex-col items-center'>
            {showLoading()}
            <div className='w-[72px] h-[72px] flex items-center justify-center rounded-full overflow-hidden object-cover bg-slate-400'>
                <ShowImage url={lesson.icon_url?.url} styles='w-[55px] h-[55px]' name='lesson icon' />
            </div>
            {iconForm()}
        </div>
    )
}

export default UpdateIcon;