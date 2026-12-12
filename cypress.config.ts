import { defineConfig } from 'cypress';

// apiUrl is read with Cypress.expose('apiUrl'); override it with --expose apiUrl=...
// The specs need the API with NODE_ENV=test (see the README of the API):
// it exposes /api/testing and does not upload anything to Cloudinary.
export default defineConfig({
    e2e: {
        baseUrl: 'http://localhost:3000',
        expose: {
            apiUrl: 'http://localhost:5000/api',
        },
        video: false,
    },
});
