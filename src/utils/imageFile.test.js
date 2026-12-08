import { z } from 'zod';
import { imageFile, MAX_ICON_SIZE } from './imageFile';

const fileList = (type, size) => [{ type, size }];
// first error message, as react-hook-form shows it, or null when valid
const validate = (schema, value) => {
    const result = schema.safeParse(value);
    return result.success ? null : result.error.issues[0].message;
};

describe('imageFile', () => {
    const icon = imageFile('el ícono', MAX_ICON_SIZE);

    test('requires a file', () => {
        expect(validate(icon, [])).toBe('Debe seleccionar el ícono');
        expect(validate(icon, undefined)).toBe('Debe seleccionar el ícono');
    });

    test('accepts only PNG, JPEG, GIF and WEBP', () => {
        expect(validate(icon, fileList('image/svg+xml', 10))).toMatch(/PNG, JPEG, GIF o WEBP/);
        expect(validate(icon, fileList('image/webp', 10))).toBeNull();
    });

    test('limits the size', () => {
        expect(validate(icon, fileList('image/png', MAX_ICON_SIZE + 1))).toBe('El ícono debe pesar 1 MB como máximo');
        expect(validate(imageFile('el GIF'), fileList('image/gif', 9 * 1024 * 1024))).toBeNull();
    });

    test('works inside an object schema', () => {
        const schema = z.object({ icon });
        expect(validate(schema, { icon: fileList('image/png', 100) })).toBeNull();
    });
});
