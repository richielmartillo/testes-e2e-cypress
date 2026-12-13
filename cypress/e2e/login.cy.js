/// <reference types="cypress"/>
import user from '../fixtures/usuario.json'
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
        cy.location('pathname').should('eq', '/dashboard.html')
    });

    it('Deve fazer login com sucesso com conta Admin - Usando comando customizado', () => {
        cy.login(user[1].email, user[1].senha)
        cy.location('pathname').should('eq', '/admin-dashboard.html')
    });

    it('Deve fazer login com sucesso - Usando importação da massa de dados', () => {
     cy.login (user[0].email, user[0].senha)
     cy.url().should('include', 'dashboard')

    });

});
