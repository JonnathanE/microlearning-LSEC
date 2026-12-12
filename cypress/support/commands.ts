import type { Credentials, Lesson, Module, ModuleInput, Session, SignupData } from '../../src/types/api';

const api = (path: string) => `${Cypress.expose('apiUrl')}${path}`;

export const admin: SignupData = {
    name: 'jonnathan',
    email: 'jonnathan@gmail.com',
    password: 'password1234',
};

export const student: SignupData = {
    name: 'gwen',
    email: 'gwen@gmail.com',
    password: 'password1234',
};

// empties the test database of the API
Cypress.Commands.add('resetDb', () => {
    cy.request('POST', api('/testing/reset'));
});

// the public signup only creates students, so the API offers this route in its test environment
Cypress.Commands.add('createAdmin', (user = admin) => {
    cy.request('POST', api('/testing/admin'), user);
});

Cypress.Commands.add('signupStudent', (user = student) => {
    cy.request('POST', api('/auth/signup'), user);
});

Cypress.Commands.add('loginAdmin', ({ email, password }: Credentials = admin) => {
    cy.request<Session>('POST', api('/auth/signinadmin'), { email, password }).then(({ body }) => {
        window.localStorage.setItem('user', JSON.stringify(body));
        window.localStorage.setItem('auth', JSON.stringify(1));
    });
    cy.visit('/admin/dashboard');
});

// fresh database with an admin signed in
Cypress.Commands.add('setupAdmin', () => {
    cy.resetDb();
    cy.createAdmin();
    cy.loginAdmin();
});

const token = () => (JSON.parse(window.localStorage.getItem('user') ?? '{}') as Session).token;

Cypress.Commands.add('createModule', ({ number, name }: ModuleInput) => {
    cy.request<Module>({
        method: 'POST',
        url: api('/module'),
        headers: { Authorization: `Bearer ${token()}` },
        body: { number, name },
    }).its('body');
});

const MIME: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', gif: 'image/gif' };

// Sends a multipart form to the API, as the admin forms do. files maps each field to a fixture.
const postForm = <T>(path: string, fields: Record<string, string>, files: Record<string, string>) => {
    const form = new FormData();
    for (const [field, value] of Object.entries(fields)) form.append(field, value);
    for (const [field, fixture] of Object.entries(files)) {
        cy.fixture(fixture, null).then((content: ArrayBuffer) => {
            const type = MIME[fixture.split('.').pop() ?? ''];
            form.append(field, new Blob([content], { type }), fixture);
        });
    }
    return cy.then(async () => {
        const res = await fetch(api(path), {
            method: 'POST',
            headers: { Authorization: `Bearer ${token()}` },
            body: form,
        });
        if (!res.ok) throw new Error(`POST ${path} failed with ${res.status}: ${await res.text()}`);
        return (await res.json()) as T;
    });
};

// the first lesson, which is the one the admin forms select with select(1)
const firstLessonId = () =>
    cy.request<Lesson[]>({ url: api('/lesson'), headers: { Authorization: `Bearer ${token()}` } }).then(({ body }) => {
        const [lesson] = body;
        if (!lesson) throw new Error('createMicro and createCard need a lesson: call createLesson first');
        return lesson._id;
    });

// The content is created through the API, which is much faster than filling in the forms.
// The forms themselves are tested in CP21 (lesson), CP29 (learning capsule) and CP40 (card).

Cypress.Commands.add('createLesson', ({ nameLesson }) => {
    cy.setupAdmin();
    cy.createModule({ number: 1, name: 'Modulo Dos' }).then((module) =>
        postForm('/lesson', { name: nameLesson, module: module._id }, { icon: 'icon.png' }),
    );
});

Cypress.Commands.add('createMicro', ({ titleMicro }) => {
    firstLessonId().then((lesson) =>
        postForm('/micro', { title: titleMicro, lesson }, { image: 'apple.jpg', gif: 'Manzana.gif' }),
    );
});

Cypress.Commands.add('createCard', ({ question, correctAnswer, wrongAnswer }) => {
    firstLessonId().then((lesson) =>
        postForm('/card', { question, lesson, correctAnswer, wrongAnswer }, { gif: 'Manzana.gif' }),
    );
});

// a lesson with one learning capsule and one card
Cypress.Commands.add('createContent', ({ nameLesson }) => {
    cy.createLesson({ nameLesson });
    cy.createMicro({ titleMicro: 'Exmple' });
    cy.createCard({ question: 'Example Question', correctAnswer: 'Manzana', wrongAnswer: 'Pera' });
});

declare global {
    namespace Cypress {
        interface Chainable {
            /** empties the test database of the API */
            resetDb(): Chainable<void>;
            createAdmin(user?: SignupData): Chainable<void>;
            signupStudent(user?: SignupData): Chainable<void>;
            /** signs in through the API and opens the dashboard */
            loginAdmin(credentials?: Credentials): Chainable<void>;
            /** fresh database with an admin signed in */
            setupAdmin(): Chainable<void>;
            /** needs an admin signed in */
            createModule(module: ModuleInput): Chainable<Module>;
            /** fresh database, an admin, a module and this lesson */
            createLesson(lesson: { nameLesson: string }): Chainable<void>;
            /** needs a lesson; adds the capsule to the first one */
            createMicro(micro: { titleMicro: string }): Chainable<void>;
            /** needs a lesson; adds the card to the first one */
            createCard(card: { question: string; correctAnswer: string; wrongAnswer: string }): Chainable<void>;
            /** a lesson with one learning capsule and one card */
            createContent(content: { nameLesson: string }): Chainable<void>;
        }
    }
}
