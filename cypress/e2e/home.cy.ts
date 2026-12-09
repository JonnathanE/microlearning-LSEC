describe('Learn', () => {
    beforeEach(() => {
        cy.createContent({ nameLesson: 'Frutas' });
        cy.visit('/learn');
    });

    it('CP51 list microlearning in the user interfaz', () => {
        cy.contains('Frutas');
    });

    it('CP52 Login to the learn page', () => {
        cy.contains('Frutas');
        cy.get('button[data-testid="btn-user-learn"]').click();
        cy.contains('Exmple');
        cy.contains('button', 'Terminar lección').click();
        cy.location('pathname').should('eq', '/learn');
    });

    it('CP53 Login to the practice page', () => {
        cy.contains('Frutas');
        cy.get('button[data-testid="btn-user-practice"]').click();
        cy.contains('Example Question');
        cy.get('input[name=answer][value=Manzana]').should('exist');
        cy.get('input[name=answer][value=Pera]').should('exist');
    });
});

describe('Progress', () => {
    beforeEach(() => {
        cy.createContent({ nameLesson: 'Frutas' });
        cy.visit('/learn/progress');
    });

    it('CP54 view lesson progress', () => {
        cy.contains('Frutas');
    });
});
