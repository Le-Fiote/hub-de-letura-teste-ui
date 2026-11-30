/// <reference types="cypress" />
import { faker } from '@faker-js/faker';
import CadastroPage from '../support/pages/cadastro-page';

describe('Funcionalidade: Cadastro no hub de Leitura', () => {

    beforeEach(() => {
        CadastroPage.visitarPaginaCadastro()
    });

    afterEach(() => {
        cy.screenshot()
    });

    it('Deve preencher formulário de cadastro com sucesso, usando função JS', () => {
        let email = `teste${Date.now()}@teste.com`
        cy.get('#name').type('Wendel')
        cy.get('#email').type(email)
        cy.get('#phone').type('62123456789')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        //voltar como estava //falhando de proposito
        cy.url().should('include', 'dashboard')
    });

    it('Deve preencher formulário de cadastro com sucesso, usando Faker', () => {
        let email = faker.internet.email()
        let nome = faker.person.fullName()
        cy.get('#name').type(nome)
        cy.get('#email').type(email)
        cy.get('#phone').type('62123456789')
        cy.get('#password').type('Teste@123')
        cy.get('#confirm-password').type('Teste@123')
        cy.get('#terms-agreement').check()
        cy.get('#register-btn').click()
        //Resultado esperado
        cy.url().should('include', 'dashboard')
        cy.get('#user-name').should('contain', nome)
    });

    it('Deve preencher cadastro com sucesso - Usando comando customizado', () => {  
       let email = `teste${Date.now()}@teste.com`
       let telefone = faker.phone.number('62#########')
       let nome = faker.person.fullName({sex: 'male'})
        cy.preencherCadastro(
            nome,
            email,
            telefone, 
            'Teste@123',
            'Teste@123'    
        )
                cy.url().should('include', 'dashboard')
    });

    it('Deve fazer cadastro com sucesso - Usando Page Objects', () => {
        let email = faker.internet.email()
        CadastroPage.preencherCadastro('Wendel', email, '62123456789', 'senha123', 'senha123')
        cy.url().should('include', 'dashboard')
    });

    it('Deve validar mensagem ao tentar cadastrar sem preencher nome', () => {
        let email = faker.internet.email()
        let telefone = faker.phone.number('62#########')
        CadastroPage.preencherCadastro('', email, 'telefone', 'senha123', 'senha123')
        cy.get(':nth-child(1) > .invalid-feedback').should('be.visible', 'Nome deve ter pelo menos 2 caracteres')
    });

});