import { admin, student } from '../support/commands';

describe('Auth', () => {
    beforeEach(() => {
        cy.resetDb();
        cy.signupStudent();
        cy.visit('/');
    });

    it('CP01 frontpage can be opened', () => {
        cy.contains('Aprende Lengua de Señas Ecuatoriana');
    });

    it('CP02 signup button in navbar can be opened', () => {
        cy.get('nav').contains('a:visible', 'Crear cuenta').click();
        cy.location('pathname').should('eq', '/signup');
    });

    it('CP03 signup button in hero can be opened', () => {
        cy.contains('p', 'Aprende vocabulario básico').parent().contains('a', 'Crear cuenta').click();
        cy.location('pathname').should('eq', '/signup');
    });

    it('CP04 signup form can be opened', () => {
        cy.visit('/signup');
        cy.get('input[name=name]').type('damian');
        cy.get('input[name=email]').type('damian@gmail.com');
        cy.get('input[name=password]').type('password1234');
        cy.get('[data-testid="btnSubmit"]').click();
        cy.contains('damian');
    });

    it('CP05 signup fails with repeated email', () => {
        cy.visit('/signup');
        cy.get('input[name=name]').type(student.name);
        cy.get('input[name=email]').type(student.email);
        cy.get('input[name=password]').type(student.password);
        cy.get('[data-testid="btnSubmit"]').click();
        cy.contains('El correo electrónico ya existe');
    });

    it('CP06 signup fails with wrong email', () => {
        cy.visit('/signup');
        cy.get('input[name=name]').type('gwen');
        cy.get('input[name=email]').type('gwengmail.com');
        cy.get('input[name=password]').type('password1234');
        cy.get('[data-testid="btnSubmit"]').click();
        // the browser blocks the submit of an invalid type="email" input
        cy.get('input[name=email]:invalid').should('exist');
        cy.location('pathname').should('eq', '/signup');
    });

    it('CP06b signup fails with a short password', () => {
        cy.visit('/signup');
        cy.get('input[name=name]').type('damian');
        cy.get('input[name=email]').type('damian@gmail.com');
        cy.get('input[name=password]').type('1234567');
        cy.get('[data-testid="btnSubmit"]').click();
        cy.contains('La contraseña debe tener al menos 8 caracteres');
    });

    it('CP07 login button can be opened', () => {
        cy.contains('a:visible', 'Iniciar sesión').click();
        cy.location('pathname').should('eq', '/signin');
    });

    it('CP08 login form can be opened', () => {
        cy.visit('/signin');
        cy.get('input[name=email]').type(student.email);
        cy.get('input[name=password]').type(student.password);
        cy.get('[data-testid="form-login-button"]').click();
        cy.contains(student.name);
    });

    it('CP09 login fails with wrong password', () => {
        cy.visit('/signin');
        cy.get('input[name=email]').type(student.email);
        cy.get('input[name=password]').type('wrongpassword');
        cy.get('[data-testid="form-login-button"]').click();
        cy.contains('El correo electrónico o la contraseña no coinciden');
    });

    it('CP10 login fails with wrong email', () => {
        cy.visit('/signin');
        cy.get('input[name=email]').type('gwen01@gmail.com');
        cy.get('input[name=password]').type(student.password);
        cy.get('[data-testid="form-login-button"]').click();
        // the API does not reveal whether the email is registered
        cy.contains('El correo electrónico o la contraseña no coinciden');
    });
});

describe('Login Admin', () => {
    beforeEach(() => {
        cy.resetDb();
        cy.createAdmin();
        cy.signupStudent();
        cy.visit('/admin/signin');
    });

    it('CP11 admin login form can be opened', () => {
        cy.get('input[name=email]').type(admin.email);
        cy.get('input[name=password]').type(admin.password);
        cy.get('[data-testid="form-login-admin-button"]').click();
        cy.contains(admin.name);
        cy.contains('Panel Administrativo');
    });

    it('CP12 admin login fails with wrong password', () => {
        cy.get('input[name=email]').type(admin.email);
        cy.get('input[name=password]').type('wrongpassword');
        cy.get('[data-testid="form-login-admin-button"]').click();
        cy.contains('El correo electrónico o la contraseña no coinciden');
    });

    it('CP13 login fails with wrong email', () => {
        cy.get('input[name=email]').type('nobody@gmail.com');
        cy.get('input[name=password]').type(admin.password);
        cy.get('[data-testid="form-login-admin-button"]').click();
        cy.contains('El correo electrónico o la contraseña no coinciden');
    });

    it('CP13b admin login fails for a student', () => {
        cy.get('input[name=email]').type(student.email);
        cy.get('input[name=password]').type(student.password);
        cy.get('[data-testid="form-login-admin-button"]').click();
        cy.contains('No tiene los permisos para ingresar a la página');
    });
});

describe('Cerrar sesión', () => {
    beforeEach(() => {
        cy.setupAdmin();
        cy.visit('/learn');
    });

    it('CP55 cerrar sesion', () => {
        cy.get('img[alt="Extra small avatar"]:visible').first().click();
        cy.contains(admin.name);
        cy.contains('a:visible', 'Cerrar sesión').click();
        cy.contains('a:visible', 'Iniciar sesión');
    });
});

describe('Sesión expirada', () => {
    beforeEach(() => {
        cy.resetDb();
        cy.signupStudent();
        cy.visit('/signin');
        cy.get('input[name=email]').type(student.email);
        cy.get('input[name=password]').type(student.password);
        cy.get('[data-testid="form-login-button"]').click();
        cy.contains(student.name);
    });

    it('CP56 an invalid token ends the session', () => {
        cy.window().then((win) => {
            const user = JSON.parse(win.localStorage.getItem('user') ?? '{}') as object;
            win.localStorage.setItem('user', JSON.stringify({ ...user, token: 'expired' }));
        });
        cy.visit('/learn/progress');
        cy.contains('Su sesión expiró');
        cy.location('pathname').should('eq', '/signin');
    });
});
