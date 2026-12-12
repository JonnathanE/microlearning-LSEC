import { z } from 'zod';
import { imageFile, MAX_ICON_SIZE } from './imageFile';

const fileList = (type: string, size: number) => [new File([new Uint8Array(size)], 'image', { type })];
// first error message, as react-hook-form shows it, or null when valid
const validate = (schema: z.ZodType, value: unknown) => {
    const result = schema.safeParse(value);
    return result.success ? null : (result.error.issues[0]?.message ?? null);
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

    test('gives the selected file', () => {
        const schema = z.object({ icon });
        const files = fileList('image/png', 100);
        expect(validate(schema, { icon: files })).toBeNull();
        expect(schema.parse({ icon: files }).icon).toBe(files[0]);
    });
});
