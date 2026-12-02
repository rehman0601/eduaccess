// Reusable custom Cypress commands for the Online Examination Portal

Cypress.Commands.add("resetTestStore", () => {
  cy.request("POST", "http://localhost:4000/api/test/reset").its("status").should("eq", 200);
});

Cypress.Commands.add("loginAsStudent", (email, password) => {
  cy.visit("/login");
  cy.get('[data-cy="email"]').clear().type(email);
  cy.get('[data-cy="password"]').clear().type(password);
  cy.get('[data-cy="login-btn"]').click();
  cy.url().should("include", "/dashboard");
  cy.get('[data-cy="student-info"]').should("be.visible");
});

Cypress.Commands.add("openExamInstructions", (examIndex = 0) => {
  cy.get('[data-cy="exam-card"]').eq(examIndex).within(() => {
    cy.get('[data-cy="start-exam"]').click();
  });
  cy.url().should("include", "/instructions");
  cy.get('[data-cy="instructions-card"]').should("be.visible");
});

Cypress.Commands.add("startExamAfterAcknowledge", (examIndex = 0) => {
  cy.openExamInstructions(examIndex);
  cy.get('[data-cy="acknowledge-checkbox"]').check().should("be.checked");
  cy.get('[data-cy="begin-exam-btn"]').should("not.be.disabled").click();
  cy.url().should("match", /\/exam\/[^/]+$/);
  cy.get('[data-cy="question-card"]').should("be.visible");
});

Cypress.Commands.add("selectAnswer", (optionKey) => {
  cy.get(`[data-cy="option-${optionKey}"]`).check().should("be.checked");
});
