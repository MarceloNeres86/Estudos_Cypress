//teste customizado 1 primeira versao
//Cypress.Commands.add('fillMandatoryFieldsAndSubmit', () => {
  //cy.get('#firstName').type('Marcelo')
  //cy.get('#lastName').type('Neres')
  //cy.get('#email').type('marcelo.neres@example.com')
  //cy.get('#open-text-area').type('Teste')
  //cy.get('button[type="submit"]').click()
//})

//teste customizado 2 segunda versao
Cypress.Commands.add('fillMandatoryFieldsAndSubmit', data => {
  cy.get('#firstName').type(data.firstName)
  cy.get('#lastName').type(data.lastName)
  cy.get('#email').type(data.email)
  cy.get('#open-text-area').type(data.text)
 cy.contains('button', 'Enviar').click()
})
  
