import { z } from 'zod';

/**
 * Required text field: rejects an empty value and a missing one (an unselected option)
 * @param {string} message
 */
export const requiredString = message => z.string({ error: message }).min(1, message);

/**
 * Required email: shows `required` when it is empty and `invalid` when it has a wrong format
 * @param {string} required
 * @param {string} invalid
 */
export const requiredEmail = (required, invalid) => requiredString(required).pipe(z.email(invalid));

/**
 * Positive whole number typed in an <input type="number"> (react-hook-form gives a string)
 * @param {string} required message for an empty field
 */
export const positiveInteger = required =>
    requiredString(required).pipe(
        z.coerce.number()
            .int('Debe ingresar un número entero')
            .positive('Debe ingresar un número mayor que cero')
    );
