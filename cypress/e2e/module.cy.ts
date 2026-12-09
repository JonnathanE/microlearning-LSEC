describe('Module', () => {
    beforeEach(() => {
        cy.setupAdmin();
    });

    it('CP14 create a model', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/module/create');
        cy.get('input:first').type('1');
        cy.get('input:last').type('Modulo Uno');
        cy.get('input[value="Crear"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
    });

    it('CP15 create module fails because it does not enter a number in input', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/module/create');
        cy.get('input').eq(1).type('Modulo Uno');
        cy.get('input[value="Crear"]').click();
        cy.contains('Requiere que ingrese un número para el módulo');
    });

    it('CP16 create module fails because it does not enter a name in input', () => {
        cy.contains('Panel Administrativo');
        cy.visit('/admin/module/create');
        cy.get('input').eq(0).type('1');
        cy.get('input[value="Crear"]').click();
        cy.contains('Requiere que ingrese un nombre para el módulo');
    });

    it('CP17 create module fails because it has a repeating number', () => {
        const newModule = {
            number: 1,
            name: 'Modulo Dos',
        };
        cy.createModule({ number: newModule.number, name: newModule.name });
        cy.contains('Panel Administrativo');
        cy.visit('/admin/module/create');
        cy.get('input:first').type('1');
        cy.get('input:last').type('Modulo Dos');
        cy.get('input[value="Crear"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-error');
        cy.contains('El número ya existe');
    });

    it('CP18 list all modules', () => {
        const newModule = {
            number: 1,
            name: 'Modulo Dos',
        };
        cy.createModule({ number: newModule.number, name: newModule.name });
        cy.contains('Panel Administrativo');
        cy.visit('/admin/showmodules');
    });

    it('CP19 update info modules', () => {
        // define a module
        const newModule = {
            number: 1,
            name: 'Modulo Dos',
        };
        // create a module
        cy.createModule({ number: newModule.number, name: newModule.name });
        cy.contains('Panel Administrativo');
        // go to list all modules
        cy.visit('/admin/showmodules');
        // go to update module page
        cy.contains('tbody tr:first button', 'Modificar').click();
        cy.contains(newModule.name);
        // fill out form
        cy.get('[data-testid="inputNumber"]').type('2');
        cy.get('[data-testid="inputName"]').type('Modulo Tres');
        // update
        cy.get('input[value="Actualizar"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('¡Módulo actualizado con éxito!');
    });

    it('CP20 delete modules', () => {
        const newModule = {
            number: 1,
            name: 'Modulo Dos',
        };
        cy.createModule({ number: newModule.number, name: newModule.name });
        cy.contains('Panel Administrativo');
        cy.visit('/admin/showmodules');
        cy.contains('tbody tr:first button', 'Eliminar').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('Su archivo ha sido eliminado');
    });
});
