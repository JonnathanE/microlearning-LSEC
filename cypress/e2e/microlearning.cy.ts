describe('Microlearning', () => {
    beforeEach(() => {
        cy.createLesson({ nameLesson: 'Frutas' });
    });

    it('CP29 create a microlearning', () => {
        cy.contains('Panel Administrativo');
        // go to create microlearning page
        cy.visit('/admin/micro/create');
        // upload file to the input filed
        cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg');
        cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
        // fill out the form
        cy.get('[data-testid="inputTitle"]').type('Micro 01');
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.get('.swal2-success');
        cy.contains('¡Microcontenido creado con éxito!');
    });

    it('CP30 the lesson is not created if you do not enter the image', () => {
        cy.contains('Panel Administrativo');
        // go to create microlearning page
        cy.visit('/admin/micro/create');
        // upload file to the input filed
        //cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg')
        cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
        // fill out the form
        cy.get('[data-testid="inputTitle"]').type('Micro 01');
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('Debe seleccionar la imagen');
        // cy.get('.swal2-success')
        // cy.contains('¡Microcontenido creado con éxito!')
    });

    it('CP31 the lesson is not created if you do not enter the gif', () => {
        cy.contains('Panel Administrativo');
        // go to create microlearning page
        cy.visit('/admin/micro/create');
        // upload file to the input filed
        cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg');
        //cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif')
        // fill out the form
        cy.get('[data-testid="inputTitle"]').type('Micro 01');
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('Debe seleccionar el GIF');
        // cy.get('.swal2-success')
        // cy.contains('¡Microcontenido creado con éxito!')
    });

    it('CP32 the microlearning is not created if the title is not entered', () => {
        cy.contains('Panel Administrativo');
        // go to create microlearning page
        cy.visit('/admin/micro/create');
        // upload file to the input filed
        cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg');
        cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
        // fill out the form
        //cy.get('[data-testid="inputTitle"]').type('Micro 01')
        cy.get('select').select(1);
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('El nombre de la lección es requerido');
        // cy.get('.swal2-success')
        // cy.contains('¡Microcontenido creado con éxito!')
    });

    it('CP33 the microlearning is not created if I do not select the lesson', () => {
        cy.contains('Panel Administrativo');
        // go to create microlearning page
        cy.visit('/admin/micro/create');
        // upload file to the input filed
        cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg');
        cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
        // fill out the form
        cy.get('[data-testid="inputTitle"]').type('Micro 01');
        //cy.get('select').select(1)
        // upload
        cy.get('input[value="Crear"]').click();
        cy.contains('Debe de elegir un módulo');
        // cy.get('.swal2-success')
        // cy.contains('¡Microcontenido creado con éxito!')
    });

    it('CP34 list all microlearnings', () => {
        cy.createMicro({ titleMicro: 'Micro 01' });
        // GO TO LIST ALL MICROLEARNING
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showmicrolearnings');
    });

    it('CP35 view info microlearning', () => {
        cy.createMicro({ titleMicro: 'Micro 01' });
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showmicrolearnings');
        // go to update module page
        cy.contains('tbody tr:first button', 'Ver más').click();
        cy.contains('Micro 01');
    });

    it('CP36 update info microlearning', () => {
        cy.createMicro({ titleMicro: 'Micro 01' });
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showmicrolearnings');
        // go to update microlearning page
        cy.contains('tbody tr:first button', 'Modificar').click();
        // fill out form
        cy.get('[data-testid="inputTitle"]').type('Micro 01');
        cy.get('select').select(1);
        // update
        cy.get('input[value="Actualizar"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('¡El Microcontenido se actualizó correctamente!');
    });

    it('CP37 update gif microlearning', () => {
        cy.createMicro({ titleMicro: 'Micro 01' });
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showmicrolearnings');
        // go to update microlearning page
        cy.contains('tbody tr:first button', 'Modificar').click();
        // fill out form
        //cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg')
        cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif');
        // update
        cy.get('input[value="Actualizar Gif"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('¡El Gif se actualizó correctamente!');
    });

    it('CP38 update image microlearning', () => {
        cy.createMicro({ titleMicro: 'Micro 01' });
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showmicrolearnings');
        // go to update microlearning page
        cy.contains('tbody tr:first button', 'Modificar').click();
        // fill out form
        cy.get('input[id="imageFile"]').selectFile('cypress/fixtures/apple.jpg');
        //cy.get('input[id="gifFile"]').selectFile('cypress/fixtures/Manzana.gif')
        // update
        cy.get('input[value="Actualizar Imagen"]').click();
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('¡La imágen se actualizó correctamente!');
    });

    it('CP39 delete lesson', () => {
        cy.createMicro({ titleMicro: 'Micro 01' });
        cy.contains('Panel Administrativo');
        // go to list all lessons
        cy.visit('/admin/showmicrolearnings');
        // click delete button
        cy.contains('tbody tr:first button', 'Eliminar').click();
        // delete confirm
        cy.get('.swal2-confirm').click();
        cy.get('.swal2-success');
        cy.contains('Su archivo ha sido eliminado');
    });
});
