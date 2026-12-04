import * as yup from 'yup';
import { imageFile, MAX_ICON_SIZE } from './imageFile';

const fileList = (type, size) => [{ type, size }];
const validate = (schema, value) => schema.validate(value).then(() => null, error => error.message);

describe('imageFile', () => {
    const icon = imageFile('el ícono', MAX_ICON_SIZE);

    test('requires a file', async () => {
        expect(await validate(icon, [])).toBe('Debe seleccionar el ícono');
    });

    test('accepts only PNG, JPEG, GIF and WEBP', async () => {
        expect(await validate(icon, fileList('image/svg+xml', 10))).toMatch(/PNG, JPEG, GIF o WEBP/);
        expect(await validate(icon, fileList('image/webp', 10))).toBeNull();
    });

    test('limits the size', async () => {
        expect(await validate(icon, fileList('image/png', MAX_ICON_SIZE + 1))).toBe('El ícono debe pesar 1 MB como máximo');
        expect(await validate(imageFile('el GIF'), fileList('image/gif', 9 * 1024 * 1024))).toBeNull();
    });

    test('works inside an object schema', async () => {
        const schema = yup.object({ icon });
        expect(await validate(schema, { icon: fileList('image/png', 100) })).toBeNull();
    });
});
