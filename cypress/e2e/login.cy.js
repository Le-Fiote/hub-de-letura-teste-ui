/// <reference types="cypress" />
import user from"../fixtures/usuario.json"

describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
    cy.visit('login.html')
  });

  it('Deve realizar login com sucesso', () => {
    cy.get('#email').type('usuario@teste.com')
    cy.get('#password').type('user123')
    cy.get('#login-btn').click()
    cy.url().should('include', 'dashboard')
  }); 

  it('Deve fazer login com sucesso - Usando comando customizado', () => {
    cy.login('usuario@teste.com', 'user123')
  });

  it('Deve fazer login com sucesso usando conta Admin - Usando comando customizado', () => {
    cy.login('admin@biblioteca.com', 'admin123')

    });

  it.only('Deve fazer login com sucesso usando conta Admin - Usando importação com massa de dados', () => {
    cy.login(user.email, user.senha)
        });

});