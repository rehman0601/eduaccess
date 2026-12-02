# Test Execution Report

**Project:** Online Examination System Testing (STQA Group Assignment)  
**Test Execution Date:** 2026-11-27  
**Environment:** macOS (darwin-arm64), Node.js v24.10.0, Cypress 14.5.4, Electron 130 (Headless)  
**Application URLs:** Frontend `http://localhost:5173` | Backend API `http://localhost:4000`

---

## 1. Test Execution Summary

| Suite | Spec File | Total Tests | Passed | Failed | Skipped | Duration |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: |
| **Core Functional E2E Suite** | `cypress/e2e/online_exam.cy.js` | 11 | 11 | 0 | 0 | 19s |
| **Defect Verification Suite** | `cypress/e2e/defects_verification.cy.js` | 3 | 0 | 3 | 0 | 28s |
| **Combined Total** | Both specs | **14** | **11** | **3** | **0** | **47s** |

- **Core Functional Pass Rate:** 11 / 11 (**100%**)
- **Confirmed Open Defects Verified:** 3 (`DEF-001`, `DEF-002`, `DEF-003`)

---

## 2. Detailed Results — Core Functional Suite (`online_exam.cy.js`)

| Test Case ID | Description | Status | Duration |
| :--- | :--- | :---: | :---: |
| **TC01** | Login with valid credentials redirects to student dashboard | **Passed** | 1816 ms |
| **TC02** | Login with invalid or empty credentials displays error message | **Passed** | 1446 ms |
| **TC03** | Verify examination instructions, metadata, and acknowledgment requirement | **Passed** | 2099 ms |
| **TC04** | Start examination after acknowledging instructions | **Passed** | 1938 ms |
| **TC05** | Select an answer and verify answered/unanswered indicators update | **Passed** | 1984 ms |
| **TC06** | Verify selected answer persists after navigating between questions | **Passed** | 1600 ms |
| **TC07** | Navigate forward through all questions using Next and enforce upper boundary | **Passed** | 1478 ms |
| **TC08** | Navigate backward using Previous and enforce lower boundary on Question 1 | **Passed** | 1516 ms |
| **TC09** | Verify unanswered question warning dialog and ability to return to exam | **Passed** | 1988 ms |
| **TC10** | Verify final submission confirmation page and persisted submission status | **Passed** | 2799 ms |
| **TC11** | Verify duplicate submission is prevented across UI, URL navigation, and API | **Passed** | 1837 ms |

---

## 3. Detailed Results — Defect Verification Suite (`defects_verification.cy.js`)

| Test ID | Defect Reference | Status | Failure Reason (Observed) |
| :--- | :--- | :---: | :--- |
| **DEF-001** | Case-insensitive email login | **Failed** | `expected 'http://localhost:5173/login' to include '/dashboard'` (backend returned 401 on uppercase email) |
| **DEF-002** | Answer persistence across reload | **Failed** | `expected '<input>' to be 'checked'` (selected answer wiped on browser reload) |
| **DEF-003** | Clear/deselect chosen answer | **Failed** | `Expected to find element: '[data-cy="clear-response"]', but never found it.` |

---

## 4. Screenshots & Evidence References

### Core Functional Screenshots (`cypress/screenshots/online_exam.cy.js/`)
1. `TC01-valid-login-dashboard.png` — Student dashboard after successful login (`2560x1440`)
2. `TC02-invalid-login-error.png` — Inline error alert on invalid login attempt (`2560x1440`)
3. `TC03-exam-instructions.png` — Instructions page with metadata and disabled Start button (`2560x1654`)
4. `TC04-exam-started.png` — Active examination interface on Question 1 (`2560x1442`)
5. `TC05-answer-selected.png` — Option B selected with Question 1 marked Answered (`2560x1442`)
6. `TC09-unanswered-warning-modal.png` — Submission modal warning of 3 unanswered questions (`2560x1440`)
7. `TC10-submission-confirmation.png` — Final submission receipt with `SUB-...` ID and score (`2560x1496`)
8. `TC11-duplicate-submission-prevented.png` — Duplicate submission guard blocking re-entry (`2560x1440`)

### Defect Failure Screenshots (`cypress/screenshots/defects_verification.cy.js/`)
1. `Defect Reproduction & Verification Suite (Open Defects) -- DEF-001 Login should handle uppercasemixed-case student email addresses (failed).png`
2. `Defect Reproduction & Verification Suite (Open Defects) -- DEF-002 Selected answers should persist across browser reload during active exam (failed).png`
3. `Defect Reproduction & Verification Suite (Open Defects) -- DEF-003 Student should be able to cleardeselect a chosen answer option (failed).png`
