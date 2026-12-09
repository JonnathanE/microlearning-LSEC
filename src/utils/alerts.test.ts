import { AxiosError, AxiosHeaders, type AxiosResponse } from 'axios';
import Swal from 'sweetalert2';
import { alertApiError, alertSuccess, confirmDelete, confirmSave } from './alerts';

const apiError = (message: string) => {
    const config = { headers: new AxiosHeaders() };
    const response: AxiosResponse = {
        status: 409,
        statusText: '',
        data: { error: message, code: 'CONFLICT' },
        headers: {},
        config,
    };
    return new AxiosError('Request failed', undefined, config, null, response);
};

describe('alerts', () => {
    afterEach(() => Swal.close());

    test('shows a success', () => {
        alertSuccess('¡Módulo creado con éxito!');
        expect(Swal.getTitle()).toHaveTextContent('¡Módulo creado con éxito!');
        expect(Swal.getIcon()).toHaveClass('swal2-success');
    });

    test('shows the message of the API', () => {
        alertApiError(apiError('El módulo ya existe'), 'fallback');
        expect(Swal.getHtmlContainer()).toHaveTextContent('El módulo ya existe');
        expect(Swal.getIcon()).toHaveClass('swal2-error');
    });

    test('resolves true when the user confirms', async () => {
        const answer = confirmSave();
        expect(Swal.getConfirmButton()).toHaveTextContent('Guardar cambios');
        Swal.clickConfirm();
        await expect(answer).resolves.toBe(true);
    });

    test('resolves false when the user cancels', async () => {
        const answer = confirmDelete();
        expect(Swal.getCancelButton()).toHaveTextContent('Cancelar');
        Swal.clickCancel();
        await expect(answer).resolves.toBe(false);
    });
});
