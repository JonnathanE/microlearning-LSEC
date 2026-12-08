import type { z } from 'zod';
import { requiredString, requiredEmail, positiveInteger } from './validation';

const validate = (schema: z.ZodType, value: unknown) => {
    const result = schema.safeParse(value);
    return result.success ? null : (result.error.issues[0]?.message ?? null);
};

describe('requiredString', () => {
    const name = requiredString('Ingrese el nombre');

    test('rejects an empty or missing value', () => {
        expect(validate(name, '')).toBe('Ingrese el nombre');
        expect(validate(name, undefined)).toBe('Ingrese el nombre');
        expect(validate(name, 'Saludos')).toBeNull();
    });
});

describe('requiredEmail', () => {
    const email = requiredEmail('Ingrese el correo', 'Correo no válido');

    test('says it is required before checking the format', () => {
        expect(validate(email, '')).toBe('Ingrese el correo');
        expect(validate(email, 'gwen')).toBe('Correo no válido');
        expect(validate(email, 'gwen@gmail.com')).toBeNull();
    });
});

describe('positiveInteger', () => {
    const number = positiveInteger('Ingrese el número');

    test('parses the text of a number input', () => {
        expect(number.parse('3')).toBe(3);
    });

    test('rejects empty, decimal, zero and negative values', () => {
        expect(validate(number, '')).toBe('Ingrese el número');
        expect(validate(number, '1.5')).toBe('Debe ingresar un número entero');
        expect(validate(number, '0')).toBe('Debe ingresar un número mayor que cero');
        expect(validate(number, '-2')).toBe('Debe ingresar un número mayor que cero');
    });
});
