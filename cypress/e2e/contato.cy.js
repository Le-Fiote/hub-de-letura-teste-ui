/// <reference types="cypress" />


describe('Funcionalidade: Contato', () => {

  beforeEach(() => {
    cy.visit('index.html')
  });

it('Deve preencher formulário de contato com sucesso', () => {
  //Aqui vai ser implementado o primeiro teste
  cy.get('[name="name"]').type('Wendel')
  cy.get('[name="email"]').type('wendelgabriel@teste.com')
  cy.get('[name="subject"]').select('Parcerias')
  cy.get('[name="message"]').type('Mensagem de teste')
  cy.get('#btn-submit').click()
  //Resultado esperado
  cy.contains('#alert-container', 'Contato enviado com sucesso!').should('be.visible');
});

it('Deve validar mensagem de erro ao enviar sem preencher nome', ()=>{
  cy.get('[name="name"]').clear()
  cy.get('[name="email"]').type('wendelgabriel@teste.com')
  cy.get('[name="subject"]').select('Parcerias')
  cy.get('[name="message"]').type('Mensagem de teste')
  cy.get('#btn-submit').click()
  //Resultado esperado
  cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome.');
});

it('Deve validar mensagem de erro ao enviar sem preencher email', ()=>{
  cy.get('[name="name"]').type('Wendel')
  cy.get('[name="email"]').clear()
  cy.get('[name="subject"]').select('Parcerias')
  cy.get('[name="message"]').type('Mensagem de teste')
  cy.get('#btn-submit').click()
  //Resultado esperado
  cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail.');
});

it('Deve validar mensagem de erro ao enviar sem preencher assunto', ()=>{
  cy.get('[name="name"]').type('Wendel')
  cy.get('[name="email"]').type('wendelgabriel@teste.com')
  cy.get('[name="message"]').type('Mensagem de teste')
  cy.get('#btn-submit').click()
  //Resultado esperado
  cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto');
});


it('Deve validar mensagem de erro ao enviar sem preencher mensagem', ()=>{
  cy.get('[name="name"]').type('Wendel')
  cy.get('[name="email"]').type('wendelgabriel@teste.com')
  cy.get('[name="subject"]').select('Parcerias')
  cy.get('[name="message"]').clear()
  cy.get('#btn-submit').click()
  cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem.');
})
});