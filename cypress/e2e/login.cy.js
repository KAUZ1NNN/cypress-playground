describe('Login', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('rejects an invalid email', () => {
    cy.get('[data-cy="email"]').type('not-an-email');
    cy.get('[data-cy="password"]').type('secret123');
    cy.get('[data-cy="login-button"]').click();
    cy.get('[data-cy="login-error"]')
      .should('be.visible')
      .and('contain', 'valid email');
  });

  it('rejects a short password', () => {
    cy.get('[data-cy="email"]').type('qa@example.com');
    cy.get('[data-cy="password"]').type('123');
    cy.get('[data-cy="login-button"]').click();
    cy.get('[data-cy="login-error"]')
      .should('be.visible')
      .and('contain', 'at least 6 characters');
  });

  it('signs in with valid credentials and signs out again', () => {
    cy.login();
    cy.get('[data-cy="logout-button"]').click();
    cy.get('[data-cy="login-button"]').should('be.visible');
  });

  it('keeps the session after a page reload', () => {
    cy.login();
    cy.reload();
    cy.get('[data-cy="welcome"]').should('contain', 'qa@example.com');
  });
});
