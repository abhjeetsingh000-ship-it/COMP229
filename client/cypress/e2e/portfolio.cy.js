describe('MyPortfolio End-to-End Tests', () => {
  const baseUrl = 'http://localhost:3001';

  it('navigates through main portfolio pages', () => {
    cy.visit(baseUrl);
    cy.contains('Welcome to My Personal Portfolio').should('be.visible');

    cy.contains('About Me').click();
    cy.url().should('include', '/about');

    cy.contains('Projects').click();
    cy.url().should('include', '/projects');
    cy.contains('My Projects').should('be.visible');

    cy.contains('Education').click();
    cy.url().should('include', '/education');

    cy.contains('Services').click();
    cy.url().should('include', '/services');

    cy.contains('Contact').click();
    cy.url().should('include', '/contact');
  });

  it('loads Sign In and Sign Up authentication pages', () => {
    cy.visit(`${baseUrl}/signin`);
    cy.contains('Sign In').should('be.visible');
    cy.get('input').should('have.length.at.least', 2);

    cy.contains('Sign Up').click();
    cy.url().should('include', '/signup');
  });
});