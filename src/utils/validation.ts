import { z } from 'zod';

/**
 * Required text field: rejects an empty value and a missing one (an unselected option)
 */
export const requiredString = (message: string) => z.string({ error: message }).min(1, message);

/**
 * Required email: shows `required` when it is empty and `invalid` when it has a wrong format
 */
export const requiredEmail = (required: string, invalid: string) => requiredString(required).pipe(z.email(invalid));

/**
 * Positive whole number typed in an <input type="number"> (react-hook-form gives a string)
 * @param required message for an empty field
 */
export const positiveInteger = (required: string) =>
    requiredString(required).pipe(
        z.coerce
            .number<string>()
            .int('Debe ingresar un número entero')
            .positive('Debe ingresar un número mayor que cero'),
    );
