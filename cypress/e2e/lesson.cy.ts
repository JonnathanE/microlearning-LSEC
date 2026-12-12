describe('Create Lesson', () => {
    beforeEach(() => {
        cy.setupAdmin();

        const newModule = {
            number: 1,
            name: 'Modulo Dos',
        };
        cy.createModule({ number: newModule.number, name: newModule.name });
    });

    it('CP21 create a lesson', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/lesson/create');
        // upload file to the input filed
        cy.get('input[type=file]').selectFile('cypress/fixtures/icon.png');
        // fill out the form
        cy.get('[data-testid="inputName"]').type('Frutas');
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.get('.swal2-success');
        cy.contains('¡Lección creado con éxito!');
    });

    it('CP22 the lesson is not created if you do not enter the icon', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/lesson/create');
        // fill out the form
        cy.get('[data-testid="inputName"]').type('Frutas');
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('Debe seleccionar el ícono');
    });

    it('CP23 the lesson is not created if the name is not entered', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/lesson/create');
        // upload file to the input filed
        cy.get('input[type=file]').selectFile('cypress/fixtures/icon.png');
        // fill out the form
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('El nombre de la lección es requerido');
    });

    it('CP24 the lesson is not created if I do not select the module', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/lesson/create');
        // upload file to the input filed
        cy.get('input[type=file]').selectFile('cypress/fixtures/icon.png');
        // fill out the form
        cy.get('[data-testid="inputName"]').type('Frutas');
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('Debe de elegir un módulo');
    });
});

describe('Lesson', () => {
    beforeEach(() => {
        cy.createLesson({ nameLesson: 'Frutas' });
    });

    it('CP25 list all lessons', () => {
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showlessons');
    });

    it('CP26 view info lesson', () => {
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showlessons');
        // go to update module page
        cy.contains('tbody tr:first button', 'Ver más').click();
        cy.contains('Frutas');
    });

    it('CP27 update lesson', () => {
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showlessons');
        // go to update module page
        cy.contains('tbody tr:first button', 'Modificar').click();
        // fill out form
        cy.get('[data-testid="inputName"]').type('Lesson test');
        cy.get('select').select(1);
        // update
        cy.get('input[value="Actualizar"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('¡La lección se actualizó correctamente!');
    });

    it('CP28 delete lesson', () => {
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showlessons');
        // click delete button
        cy.contains('tbody tr:first button', 'Eliminar').click();
        // delete confirm
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('Su archivo ha sido eliminado');
    });
});
