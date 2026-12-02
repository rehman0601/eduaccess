# STQA Project Report: Online Examination System Testing

## 1. Introduction
Online examination portals are mission-critical academic web applications where functional errors—such as lost answers, unclear unanswered-question warnings, or duplicate submissions—directly impact student assessments. This project builds a complete Online Examination Portal (**EduAssess**) using React, Vite, Node.js, and Express, and validates its end-to-end behavior using **Cypress** browser automation alongside structured **Jira** defect reporting.

## 2. Objective
- Develop a functional, responsive Online Examination Portal supporting student login, dashboard management, pre-exam instructions, multi-question MCQ navigation, unanswered-question warnings, final submission confirmation, and duplicate-submission prevention.
- Design and automate comprehensive End-to-End (E2E) test cases (`TC01`–`TC11`) in Cypress using stable `data-cy` selectors and custom reusable commands.
- Identify, verify, and document reproducible defects using Jira-ready defect templates supported by automated failure screenshots.

## 3. Scope
### In Scope
- Student authentication (valid, invalid, and empty input handling).
- Student dashboard showing profile metadata and available/submitted examination cards.
- Examination instructions screen with duration, question count, max marks, and mandatory acknowledgment checkbox.
- 5-question multiple-choice examination interface with countdown timer, Previous/Next navigation, question navigation panel, and answered/unanswered indicators.
- Submission modal summarizing answered/unanswered questions, return-to-exam workflow, confirmation receipt, and duplicate-submission prevention across UI and backend API (`409 Conflict`).

### Out of Scope
- Proctoring/webcam monitoring, role-based admin/faculty question authoring UI, and external email notifications.

## 4. Tools & Technologies Used
| Category | Tool / Technology | Purpose |
| :--- | :--- | :--- |
| Frontend UI | React 19 + Vite 6 + React Router | Single-page student examination portal |
| Styling | Custom CSS (`index.css`) | Clean, accessible academic dashboard and exam layout |
| Backend & Persistence | Node.js + Express 4 + JSON store | REST API for authentication, exams, and submission locking |
| E2E Test Automation | Cypress 14.5.4 (Electron 130) | Headless and interactive browser automation & screenshots |
| Defect Management | Jira (`rehmanwork0105.atlassian.net`, Project `KAN`) via Atlassian `twg` CLI | Live Bug tracking (`KAN-4`, `KAN-5`, `KAN-6`), metadata, and screenshot evidence |

## 5. Test Plan
- **Test Strategy:** Black-box E2E functional testing via Cypress paired with API-level verification for test state reset (`/api/test/reset`) and duplicate-submission enforcement (`409 Conflict`).
- **Entry Criteria:** Backend server running on port `4000`, frontend Vite server running on port `5173`, clean test store initialized before each test case.
- **Exit Criteria:** All 11 core functional test cases (`TC01`–`TC11`) pass cleanly with visual screenshot evidence, and all discovered open defects (`DEF-001`–`DEF-003`) are verified with reproducible steps and failure screenshots.
- **Test Commands:** `npm run test` (core suite), `npm run test:defects` (defect verification), `npm run test:open` (interactive runner).

## 6. Test Cases Summary
A total of 11 core functional test cases (`TC01`–`TC11`) and 3 defect-verification test cases (`DEF-001`–`DEF-003`) were authored and executed. Full step-by-step details are documented in [test-cases.md](test-cases.md).

## 7. Automation Implementation
- **Configuration:** Configured in `cypress.config.js` with `baseUrl: "http://localhost:5173"`, `screenshotsFolder: "cypress/screenshots"`, and automatic failure screenshots enabled.
- **Custom Commands (`cypress/support/commands.js`):**
  - `cy.resetTestStore()` — resets backend submission state before each test so tests remain independent and repeatable.
  - `cy.loginAsStudent(email, password)` — encapsulates login flow and verifies dashboard arrival.
  - `cy.openExamInstructions(examIndex)` and `cy.startExamAfterAcknowledge(examIndex)` — streamline pre-exam setup.
  - `cy.selectAnswer(optionKey)` — selects a radio option and asserts `be.checked`.
- **Resilient Selectors:** All interactive elements use dedicated `data-cy` attributes (e.g., `data-cy="email"`, `data-cy="login-btn"`, `data-cy="option-A"`, `data-cy="submit-exam"`, `data-cy="confirm-submit"`).

## 8. Defect Management
Three genuine, reproducible defects were identified outside the happy-path core suite, logged in Jira (`rehmanwork0105.atlassian.net`, project `KAN`) with attached Cypress failure screenshots, and documented in [defects.md](defects.md):
1. **DEF-001 (`KAN-4`, Medium):** Case-sensitive student email check causes uppercase/mixed-case valid emails to fail login.
2. **DEF-002 (`KAN-5`, High):** Refreshing the browser during an active exam erases all selected answers without a warning prompt.
3. **DEF-003 (`KAN-6`, Medium / Low Priority):** No "Clear Response" control exists to deselect a chosen MCQ option.

## 9. Results
- **Core Functional Suite (`online_exam.cy.js`):** 11/11 tests **Passed** (100% pass rate, 19 seconds, 8 milestone screenshots captured).
- **Defect Verification Suite (`defects_verification.cy.js`):** 3/3 defect checks **Failed as expected**, confirming `DEF-001`, `DEF-002`, and `DEF-003` with 3 failure screenshots captured.
- Full execution logs and evidence links are recorded in [test-execution-report.md](test-execution-report.md).

## 10. Conclusion
The Online Examination Portal meets all primary functional requirements for student authentication, instructions acknowledgment, answer selection/persistence across navigation, boundary checks, unanswered-question alerts, submission confirmation, and duplicate-submission blocking. Through Cypress automation, regressions in core workflows are prevented while the 3 remaining usability/resilience defects (`DEF-001`–`DEF-003`) are clearly prioritized for the next development sprint.

