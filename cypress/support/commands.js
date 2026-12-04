const api = path => `${Cypress.expose('apiUrl')}${path}`;

export const admin = {
    name: 'jonnathan',
    email: 'jonnathan@gmail.com',
    password: 'password1234',
};

export const student = {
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

Cypress.Commands.add('loginAdmin', ({ email, password } = admin) => {
    cy.request('POST', api('/auth/signinadmin'), { email, password }).then(({ body }) => {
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

Cypress.Commands.add('createModule', ({ number, name }) => {
    const { token } = JSON.parse(window.localStorage.getItem('user'));
    cy.request({
        method: 'POST',
        url: api('/module'),
        headers: { Authorization: `Bearer ${token}` },
        body: { number, name },
    });
});

Cypress.Commands.add('createLesson', ({ nameLesson }) => {
    cy.setupAdmin();
    cy.createModule({ number: 1, name: 'Modulo Dos' });
    cy.visit('/admin/lesson/create');
    cy.get('input[type=file]').selectFile('cypress/fixtures/icon.png');
    cy.get('[data-testid="inputName"]').type(nameLesson);
    cy.get('select').select(1);
    cy.get('input[value="Crear"]').click();
    cy.get('.swal2-success');
    cy.contains('¡Lección creado con éxito!');
    cy.visit('/admin/dashboard');
});

Cypress.Commands.add('createMicro', ({ titleMicro }) => {
    cy.visit('/admin/micro/create');
    cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg');
    cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
    cy.get('[data-testid="inputTitle"]').type(titleMicro);
    cy.get('select').select(1);
    cy.get('input[value="Crear"]').click();
    cy.get('.swal2-success');
    cy.contains('¡Microcontenido creado con éxito!');
    cy.visit('/admin/dashboard');
});

Cypress.Commands.add('createCard', ({ question, correctAnswer, wrongAnswer }) => {
    cy.visit('/admin/card/create');
    cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
    cy.get('[data-testid="inputQuestion"]').type(question);
    cy.get('[data-testid="inputCorrectAnswer"]').type(correctAnswer);
    cy.get('[data-testid="inputWrongAnswer"]').type(wrongAnswer);
    cy.get('select').select(1);
    cy.get('input[value="Crear"]').click();
    cy.get('.swal2-success');
    cy.contains('¡Tarjeta creada con éxito!');
    cy.visit('/admin/dashboard');
});

// a lesson with one learning capsule and one card
Cypress.Commands.add('createContent', ({ nameLesson }) => {
    cy.createLesson({ nameLesson });
    cy.createMicro({ titleMicro: 'Exmple' });
    cy.createCard({ question: 'Example Question', correctAnswer: 'Manzana', wrongAnswer: 'Pera' });
});
