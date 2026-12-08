import Swal, { type SweetAlertIcon } from 'sweetalert2';
import { apiErrorMessage } from '../api/errors';

// The app's notices and confirmations. Pages call these instead of sweetalert2.

export const alertSuccess = (title: string, text = '') => {
    void Swal.fire({ icon: 'success', title, text });
};

export const alertInfo = (title: string, text: string) => {
    void Swal.fire({ icon: 'info', title, text, confirmButtonText: 'Aceptar' });
};

export const alertError = (text: string, title = 'Oops...') => {
    void Swal.fire({ icon: 'error', title, text });
};

/** Shows the message of the API, or the fallback when it did not send one */
export const alertApiError = (error: unknown, fallback?: string) => {
    alertError(apiErrorMessage(error, fallback));
};

interface ConfirmOptions {
    title: string;
    confirmButtonText: string;
    text?: string;
    icon?: SweetAlertIcon;
}

/** Asks before an action; resolves true when the user accepts */
export const confirmAction = async ({ title, confirmButtonText, text, icon }: ConfirmOptions): Promise<boolean> => {
    const result = await Swal.fire({
        title,
        text,
        icon,
        showCancelButton: true,
        confirmButtonText,
        cancelButtonText: 'Cancelar',
    });
    return result.isConfirmed;
};

export const confirmSave = () =>
    confirmAction({ title: '¿Quieres guardar los cambios?', confirmButtonText: 'Guardar cambios' });

export const confirmDelete = async (): Promise<boolean> => {
    const result = await Swal.fire({
        title: '¿Estas seguro?',
        text: '¡No podrás revertir esto!',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: '¡Sí, bórralo!',
        cancelButtonText: 'Cancelar',
    });
    return result.isConfirmed;
};

export const alertDeleted = () => alertSuccess('¡Eliminado!', 'Su archivo ha sido eliminado');
