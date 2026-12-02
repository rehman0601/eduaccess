describe("Online Examination System - E2E Functional Test Suite", () => {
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

  it("TC01: Login with valid credentials redirects to student dashboard", () => {
    cy.visit("/login");
    cy.get('[data-cy="email"]').should("be.visible").type(studentData.validStudent.email);
    cy.get('[data-cy="password"]').should("be.visible").type(studentData.validStudent.password);
    cy.get('[data-cy="login-btn"]').click();

    cy.url().should("include", "/dashboard");
    cy.get('[data-cy="student-info"]')
      .should("be.visible")
      .and("contain", studentData.validStudent.name)
      .and("contain", studentData.validStudent.rollNumber);
    cy.get('[data-cy="exam-card"]').should("have.length", 2);
    cy.screenshot("TC01-valid-login-dashboard");
  });

  it("TC02: Login with invalid or empty credentials displays error message", () => {
    cy.visit("/login");

    // Empty fields validation
    cy.get('[data-cy="login-btn"]').click();
    cy.get('[data-cy="login-error"]')
      .should("be.visible")
      .and("contain", "Please enter both student email and password");

    // Invalid credentials validation
    cy.get('[data-cy="email"]').type(studentData.invalidStudent.email);
    cy.get('[data-cy="password"]').type(studentData.invalidStudent.password);
    cy.get('[data-cy="login-btn"]').click();

    cy.url().should("include", "/login");
    cy.get('[data-cy="login-error"]')
      .should("be.visible")
      .and("contain", "Invalid email or password");
    cy.screenshot("TC02-invalid-login-error");
  });

  it("TC03: Verify examination instructions, metadata, and acknowledgment requirement", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.openExamInstructions(0);

    cy.get('[data-cy="meta-duration"]').should("contain", "10 Minutes");
    cy.get('[data-cy="meta-questions"]').should("contain", "5 Questions");
    cy.get('[data-cy="meta-marks"]').should("contain", "20 Marks");

    cy.get('[data-cy="instructions-list"] li').should("have.length.at.least", 4);
    cy.get('[data-cy="instructions-list"]')
      .should("contain", "Do not refresh or close")
      .and("contain", "unanswered questions");

    // Start button must remain disabled until student acknowledges instructions
    cy.get('[data-cy="acknowledge-checkbox"]').should("not.be.checked");
    cy.get('[data-cy="begin-exam-btn"]').should("be.disabled");
    cy.screenshot("TC03-exam-instructions");
  });

  it("TC04: Start examination after acknowledging instructions", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    cy.get('[data-cy="exam-timer"]').should("be.visible").and("contain", "Time Remaining:");
    cy.get('[data-cy="question-number"]').should("contain", "Question 1 of 5");
    cy.get('[data-cy="question-text"]').should("be.visible");
    cy.get('[data-cy="question-nav-panel"] button[data-cy^="nav-question-"]').should("have.length", 5);
    cy.screenshot("TC04-exam-started");
  });

  it("TC05: Select an answer and verify answered/unanswered indicators update", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    cy.get('[data-cy="answered-count"]').should("contain", "0");
    cy.get('[data-cy="unanswered-count"]').should("contain", "5");
    cy.get('[data-cy="nav-question-1"]').should("have.attr", "data-status", "unanswered");

    cy.selectAnswer("B");

    cy.get('[data-cy="option-B"]').should("be.checked");
    cy.get('[data-cy="answered-count"]').should("contain", "1");
    cy.get('[data-cy="unanswered-count"]').should("contain", "4");
    cy.get('[data-cy="nav-question-1"]')
      .should("have.attr", "data-status", "answered")
      .and("have.class", "answered");
    cy.screenshot("TC05-answer-selected");
  });

  it("TC06: Verify selected answer persists after navigating between questions", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    // Select option B on Q1, navigate to Q2, select option C, then return to Q1
    cy.selectAnswer("B");
    cy.get('[data-cy="next-btn"]').click();
    cy.get('[data-cy="question-number"]').should("contain", "Question 2 of 5");

    cy.selectAnswer("C");
    cy.get('[data-cy="previous-btn"]').click();
    cy.get('[data-cy="question-number"]').should("contain", "Question 1 of 5");

    // Verify Q1 selection persisted
    cy.get('[data-cy="option-B"]').should("be.checked");
    cy.get('[data-cy="option-A"]').should("not.be.checked");

    // Navigate back to Q2 and verify Q2 selection persisted
    cy.get('[data-cy="next-btn"]').click();
    cy.get('[data-cy="option-C"]').should("be.checked");
  });

  it("TC07: Navigate forward through all questions using Next and enforce upper boundary", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    for (let q = 1; q <= 5; q++) {
      cy.get('[data-cy="question-number"]').should("contain", `Question ${q} of 5`);
      if (q < 5) {
        cy.get('[data-cy="next-btn"]').should("not.be.disabled").click();
      } else {
        // Cannot navigate beyond the last available question
        cy.get('[data-cy="next-btn"]').should("be.disabled");
      }
    }
  });

  it("TC08: Navigate backward using Previous and enforce lower boundary on Question 1", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    // Cannot navigate before Question 1
    cy.get('[data-cy="previous-btn"]').should("be.disabled");

    // Jump to Question 4 via navigation panel, then step back with Previous
    cy.get('[data-cy="nav-question-4"]').click();
    cy.get('[data-cy="question-number"]').should("contain", "Question 4 of 5");

    cy.get('[data-cy="previous-btn"]').should("not.be.disabled").click();
    cy.get('[data-cy="question-number"]').should("contain", "Question 3 of 5");

    cy.get('[data-cy="previous-btn"]').click();
    cy.get('[data-cy="question-number"]').should("contain", "Question 2 of 5");

    cy.get('[data-cy="previous-btn"]').click();
    cy.get('[data-cy="question-number"]').should("contain", "Question 1 of 5");
    cy.get('[data-cy="previous-btn"]').should("be.disabled");
  });

  it("TC09: Verify unanswered question warning dialog and ability to return to exam", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    // Answer only 2 out of 5 questions
    cy.selectAnswer("B");
    cy.get('[data-cy="next-btn"]').click();
    cy.selectAnswer("C");

    cy.get('[data-cy="submit-exam"]').click();
    cy.get('[data-cy="submit-modal"]').should("be.visible");
    cy.get('[data-cy="modal-answered-count"]').should("contain", "2");
    cy.get('[data-cy="modal-unanswered-count"]').should("contain", "3");
    cy.get('[data-cy="modal-warning"]')
      .should("be.visible")
      .and("contain", "3 unanswered questions");
    cy.screenshot("TC09-unanswered-warning-modal");

    // Return to examination and verify student remains in active exam
    cy.get('[data-cy="return-to-exam"]').click();
    cy.get('[data-cy="submit-modal"]').should("not.exist");
    cy.get('[data-cy="question-number"]').should("contain", "Question 2 of 5");
    cy.get('[data-cy="option-C"]').should("be.checked");
  });

  it("TC10: Verify final submission confirmation page and persisted submission status", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    // Answer all 5 questions
    const chosenAnswers = ["B", "C", "B", "B", "A"];
    chosenAnswers.forEach((opt, idx) => {
      cy.selectAnswer(opt);
      if (idx < chosenAnswers.length - 1) {
        cy.get('[data-cy="next-btn"]').click();
      }
    });

    cy.get('[data-cy="submit-exam"]').click();
    cy.get('[data-cy="submit-modal"]').should("be.visible");
    cy.get('[data-cy="modal-unanswered-count"]').should("contain", "0");
    cy.get('[data-cy="modal-warning"]').should("not.exist");
    cy.get('[data-cy="confirm-submit"]').click();

    cy.url().should("include", "/confirmation");
    cy.get('[data-cy="confirmation-card"]').should("be.visible");
    cy.get('[data-cy="submission-status"]').should("contain", "Submitted");
    cy.get('[data-cy="submission-id"]').should("contain", "SUB-");
    cy.get('[data-cy="confirmed-answered"]').should("contain", "5");
    cy.get('[data-cy="confirmed-unanswered"]').should("contain", "0");
    cy.get('[data-cy="confirmed-score"]').should("contain", "20 / 20");
    cy.screenshot("TC10-submission-confirmation");

    // Return to dashboard and verify Submitted status is persisted
    cy.get('[data-cy="back-to-dashboard"]').click();
    cy.url().should("include", "/dashboard");
    cy.get('[data-cy="exam-card"]').first().within(() => {
      cy.get('[data-cy="exam-status-submitted"]').should("contain", "Submitted");
      cy.get('[data-cy="start-exam"]').should("be.disabled").and("contain", "Already Submitted");
    });
  });

  it("TC11: Verify duplicate submission is prevented across UI, URL navigation, and API", () => {
    cy.loginAsStudent(studentData.validStudent.email, studentData.validStudent.password);
    cy.startExamAfterAcknowledge(0);

    cy.selectAnswer("B");
    cy.get('[data-cy="submit-exam"]').click();
    cy.get('[data-cy="confirm-submit"]').click();
    cy.url().should("include", "/confirmation");

    // 1. Direct URL navigation back to the exam page is blocked
    cy.visit("/exam/exam-stqa-101");
    cy.get('[data-cy="duplicate-guard"]')
      .should("be.visible")
      .and("contain", "already been submitted");
    cy.screenshot("TC11-duplicate-submission-prevented");

    // 2. Direct API attempt to resubmit returns 409 Conflict
    cy.request({
      method: "POST",
      url: "http://localhost:4000/api/exams/exam-stqa-101/submit",
      failOnStatusCode: false,
      body: {
        studentId: "STU-2026-001",
        answers: { q1: "A" }
      }
    }).then((response) => {
      expect(response.status).to.eq(409);
      expect(response.body.message).to.include("already been submitted");
    });
  });
});
