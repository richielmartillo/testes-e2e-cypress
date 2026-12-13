/// <reference types="cypress"/>
const user = [{ email: Cypress.env('TEST_USER_EMAIL'), senha: Cypress.env('TEST_USER_PASSWORD') }]
describe('Funcionalidade: Login', () => {

  beforeEach(() => {
    cy.visit('login.html')
  });

   it('Deve fazer login com sucesso', () => {
    cy.get('#email').type(user[0].email, { log: false })
    cy.get('#password').type(user[0].senha, { log: false })
    cy.get('#login-btn').click()
    cy.url().should('include', 'dashboard')
   });

    it('Deve fazer login com sucesso - Usando comando customizado', () => {
        cy.login(user[0].email, user[0].senha)
    });

    it('Deve fazer login com sucesso com conta Admin - Usando comando customizado', () => {
        cy.login(Cypress.env('TEST_ADMIN_EMAIL'), Cypress.env('TEST_ADMIN_PASSWORD'))
    });

    it('Deve fazer login com sucesso - Usando importação da massa de dados', () => {
     cy.login (user[0].email, user[0].senha)
     cy.url().should('include', 'dashboard')

    });

});
