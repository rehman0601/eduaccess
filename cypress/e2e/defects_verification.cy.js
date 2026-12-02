/**
 * Defect Verification Suite
 * -------------------------
 * These tests verify the 3 confirmed open defects documented in documentation/defects.md
 * (DEF-001, DEF-002, DEF-003). They are expected to FAIL against the current application
 * until the corresponding defects are resolved, producing failure screenshots for Jira evidence.
 */
describe("Defect Reproduction & Verification Suite (Open Defects)", () => {
  let studentData;

  before(() => {
    cy.fixture("student").then((data) => {
      studentData = data;
    });
  });

  beforeEach(() => {
    cy.resetTestStore();
    cy.clearLocalStorage();
  });

  it("DEF-001: Login should handle uppercase/mixed-case student email addresses", () => {
    cy.visit("/login");
    cy.get('[data-cy="email"]').type(studentData.validStudent.email.toUpperCase());
    cy.get('[data-cy="password"]').type(studentData.validStudent.password);
    cy.get('[data-cy="login-btn"]').click();

    // Fails because backend performs case-sensitive email comparison
    cy.url().should("include", "/dashboard");
  });

  it("DEF-002: Selected answers should persist across browser reload during active exam", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    cy.selectAnswer("B");
    cy.get('[data-cy="option-B"]').should("be.checked");

    // Simulate accidental browser refresh
    cy.reload();

    // Fails because in-progress answers are not persisted across reload
    cy.get('[data-cy="option-B"]').should("be.checked");
  });

  it("DEF-003: Student should be able to clear/deselect a chosen answer option", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    cy.selectAnswer("A");
    cy.get('[data-cy="answered-count"]').should("contain", "1");

    // Fails because no Clear Response / deselect control exists
    cy.get('[data-cy="clear-response"]').should("be.visible").click();
    cy.get('[data-cy="option-A"]').should("not.be.checked");
  });
});
