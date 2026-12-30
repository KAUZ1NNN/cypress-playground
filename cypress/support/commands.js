// Custom command: signs in through the UI, the same way a user would.
Cypress.Commands.add('login', (email = 'qa@example.com', password = 'secret123') => {
  cy.visit('/');
  cy.get('[data-cy="email"]').type(email);
  cy.get('[data-cy="password"]').type(password);
  cy.get('[data-cy="login-button"]').click();
  cy.get('[data-cy="welcome"]').should('contain', email);
});

// Custom command: adds a task through the UI.
Cypress.Commands.add('addTask', (title) => {
  cy.get('[data-cy="task-input"]').type(title);
  cy.get('[data-cy="add-task-button"]').click();
  cy.get('[data-cy="task-title"]').should('contain', title);
});
