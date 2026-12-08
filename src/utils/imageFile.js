import * as yup from 'yup';

// same limits as the API (middlewares/upload.ts and routes/lesson.routes.ts)
export const MAX_ICON_SIZE = 1000000;
export const MAX_IMAGE_SIZE = 10 * 1024 * 1024;
export const IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/gif', 'image/webp'];
export const IMAGE_ACCEPT = IMAGE_TYPES.join(',');

/**
 * Yup rule for a required image in a file input (a FileList)
 * @param {string} label the field with its article, e.g. 'el ícono'
 * @param {number} maxSize maximum size in bytes
 */
export const imageFile = (label, maxSize = MAX_IMAGE_SIZE) => {
    const subject = label.charAt(0).toUpperCase() + label.slice(1);
    const limit = maxSize === MAX_ICON_SIZE ? '1 MB' : '10 MB';
    return yup.mixed()
        .test('required', `Debe seleccionar ${label}`, value => value?.length > 0)
        .test('fileType', `${subject} debe ser PNG, JPEG, GIF o WEBP`,
            value => !value?.length || IMAGE_TYPES.includes(value[0].type))
        .test('fileSize', `${subject} debe pesar ${limit} como máximo`,
            value => !value?.length || value[0].size <= maxSize);
};
