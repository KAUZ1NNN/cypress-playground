describe('Task board', () => {
  beforeEach(() => {
    cy.login();
  });

  it('starts empty', () => {
    cy.get('[data-cy="empty-state"]').should('be.visible');
    cy.get('[data-cy="task-count"]').should('contain', '0 of 0 tasks done');
  });

  it('rejects an empty task title', () => {
    cy.get('[data-cy="add-task-button"]').click();
    cy.get('[data-cy="task-error"]')
      .should('be.visible')
      .and('contain', 'cannot be empty');
  });

  it('adds, completes and deletes a task', () => {
    cy.addTask('Write a regression test');

    cy.get('[data-cy="toggle-task"]').check();
    cy.get('[data-cy="task-item"]').should('have.class', 'done');
    cy.get('[data-cy="task-count"]').should('contain', '1 of 1 tasks done');

    cy.get('[data-cy="delete-task"]').click();
    cy.get('[data-cy="task-item"]').should('not.exist');
    cy.get('[data-cy="empty-state"]').should('be.visible');
  });

  it('filters active and done tasks', () => {
    cy.addTask('First task');
    cy.addTask('Second task');
    cy.get('[data-cy="task-item"]')
      .contains('First task')
      .parents('[data-cy="task-item"]')
      .find('[data-cy="toggle-task"]')
      .check();

    cy.get('[data-cy="filter-active"]').click();
    cy.get('[data-cy="task-item"]').should('have.length', 1);
    cy.get('[data-cy="task-title"]').should('contain', 'Second task');

    cy.get('[data-cy="filter-done"]').click();
    cy.get('[data-cy="task-item"]').should('have.length', 1);
    cy.get('[data-cy="task-title"]').should('contain', 'First task');

    cy.get('[data-cy="filter-all"]').click();
    cy.get('[data-cy="task-item"]').should('have.length', 2);
  });

  it('persists tasks after a page reload', () => {
    cy.addTask('Survive the reload');
    cy.reload();
    cy.get('[data-cy="task-title"]').should('contain', 'Survive the reload');
  });

  it('escapes HTML in task titles', () => {
    cy.addTask('<b>not bold</b>');
    cy.get('[data-cy="task-title"]').should('contain', '<b>not bold</b>');
    cy.get('[data-cy="task-title"] b').should('not.exist');
  });
});
