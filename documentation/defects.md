# Defect Reports (Jira Tracked)

> **Jira Workspace:** Connected to `https://rehmanwork0105.atlassian.net` (Project Key: `KAN` — *My Software Team*). All 3 confirmed defects below have been created as Jira **Bug** work items (`KAN-4`, `KAN-5`, `KAN-6`) with Start Date (`2026-11-30`), Due Dates, Assignee (`Rehman Khan`), Environment, Labels (`bug`, `stqa-cypress`, `online-exam`), and attached Cypress failure screenshots.

---

## Confirmed Defects (Reproduced, Verified & Logged in Jira)

### Defect 1: DEF-001 (`KAN-4`)
- **Jira Ticket:** [KAN-4](https://rehmanwork0105.atlassian.net/browse/KAN-4)
- **Bug ID:** `DEF-001` (`KAN-4`)
- **Bug Title:** Case-insensitive student email login fails authentication (`STUDENT@TEST.COM` rejected)
- **Module:** Student Authentication (`LoginPage` / `POST /api/auth/login`)
- **Description:** When a student enters their registered email address with uppercase or mixed-case characters (e.g., `STUDENT@TEST.COM` or `Student@test.com`), authentication fails with an invalid credential error because the backend compares `s.email === email` using strict case-sensitive equality without normalizing the email to lowercase.
- **Preconditions:** Student account `student@test.com` / `Student123` exists; application is running at `http://localhost:5173`.
- **Steps to Reproduce:**
  1. Navigate to `http://localhost:5173/login`.
  2. Enter `STUDENT@TEST.COM` in the Student Email field (`[data-cy="email"]`).
  3. Enter `Student123` in the Password field (`[data-cy="password"]`).
  4. Click **Login to Portal** (`[data-cy="login-btn"]`).
- **Expected Result:** Email lookup should be case-insensitive (RFC 5321/standard web authentication behavior), logging the student in and redirecting to `/dashboard`.
- **Actual Result:** Login fails with `"Invalid email or password. Please check your credentials."` (`401 Unauthorized`), keeping the user on `/login`.
- **Severity:** Medium
- **Priority:** Medium
- **Status:** Open (`To Do` in Jira)
- **Related Test Case:** `DEF-001` in `cypress/e2e/defects_verification.cy.js` (related to `TC01`)
- **Screenshot / Evidence:**
  - `cypress/screenshots/defects_verification.cy.js/Defect Reproduction & Verification Suite (Open Defects) -- DEF-001 Login should handle uppercasemixed-case student email addresses (failed).png` (uploaded as Jira attachment `10000` on `KAN-4`)
  - Observed Cypress assertion failure: `AssertionError: Timed out retrying after 8000ms: expected 'http://localhost:5173/login' to include '/dashboard'`

---

### Defect 2: DEF-002 (`KAN-5`)
- **Jira Ticket:** [KAN-5](https://rehmanwork0105.atlassian.net/browse/KAN-5)
- **Bug ID:** `DEF-002` (`KAN-5`)
- **Bug Title:** Browser refresh during active examination wipes all selected answers without warning
- **Module:** Examination Interface (`ExamPage.jsx`)
- **Description:** In-progress MCQ selections are stored solely in React local component state (`useState({})`) with neither `sessionStorage` draft persistence nor a browser `beforeunload` warning prompt. If a student accidentally presses `F5` / refreshes the tab during an examination, all selected answers are permanently lost and the timer resets without any confirmation dialog.
- **Preconditions:** Student is logged in and has started `exam-stqa-101`.
- **Steps to Reproduce:**
  1. Log in with `student@test.com` / `Student123` and start the STQA examination.
  2. Select Option **B** (`[data-cy="option-B"]`) on Question 1.
  3. Verify `Answered: 1 / 5` is shown.
  4. Reload the browser page (`F5` / `Cmd+R` / `cy.reload()`).
- **Expected Result:** Either the browser prompts the user before unloading (`beforeunload`) OR in-progress answers and remaining time are restored from draft storage (`sessionStorage` / backend) so student progress is not lost.
- **Actual Result:** The page reloads immediately without warning, resetting all selected answers (`Answered: 0 / 5`), unchecking Option B, and resetting the countdown timer to `10:00`.
- **Severity:** High
- **Priority:** High
- **Status:** Open (`To Do` in Jira)
- **Related Test Case:** `DEF-002` in `cypress/e2e/defects_verification.cy.js` (related to `TC06`)
- **Screenshot / Evidence:**
  - `cypress/screenshots/defects_verification.cy.js/Defect Reproduction & Verification Suite (Open Defects) -- DEF-002 Selected answers should persist across browser reload during active exam (failed).png` (uploaded as Jira attachment `10001` on `KAN-5`)
  - Observed Cypress assertion failure: `AssertionError: Timed out retrying after 8000ms: expected '<input>' to be 'checked'`

---

### Defect 3: DEF-003 (`KAN-6`)
- **Jira Ticket:** [KAN-6](https://rehmanwork0105.atlassian.net/browse/KAN-6)
- **Bug ID:** `DEF-003` (`KAN-6`)
- **Bug Title:** No "Clear Response" control to deselect a previously selected MCQ option
- **Module:** Examination Interface (`ExamPage.jsx`)
- **Description:** Standard HTML radio inputs cannot be unchecked by clicking them again once selected, and the examination interface provides no **Clear Response** button. If a student clicks an option by mistake and wishes to leave the question unanswered (e.g., to avoid guessing or mark it as unattempted), they are forced to keep one of the four options selected.
- **Preconditions:** Student is logged in and actively taking an examination on Question 1.
- **Steps to Reproduce:**
  1. Start an examination and navigate to Question 1.
  2. Click Option **A** (`[data-cy="option-A"]`).
  3. Attempt to deselect Option A or locate a `[data-cy="clear-response"]` button.
- **Expected Result:** A **Clear Response** button (or toggleable deselection control) should clear the answer for the current question and revert its navigation panel indicator back to `Unanswered`.
- **Actual Result:** No Clear Response button exists in the UI, and clicking the selected radio button again keeps it checked (`Answered: 1 / 5`).
- **Severity:** Medium
- **Priority:** Low
- **Status:** Open (`To Do` in Jira)
- **Related Test Case:** `DEF-003` in `cypress/e2e/defects_verification.cy.js` (related to `TC05` & `TC09`)
- **Screenshot / Evidence:**
  - `cypress/screenshots/defects_verification.cy.js/Defect Reproduction & Verification Suite (Open Defects) -- DEF-003 Student should be able to cleardeselect a chosen answer option (failed).png` (uploaded as Jira attachment `10002` on `KAN-6`)
  - Observed Cypress assertion failure: `AssertionError: Timed out retrying after 8000ms: Expected to find element: '[data-cy="clear-response"]', but never found it.`

---

## Reference: Common Defect Areas Evaluated (All Passed in Core Suite)
During QA analysis, the following high-risk examination scenarios were explicitly tested in `cypress/e2e/online_exam.cy.js` and confirmed to be **working properly (No Defect Found)**:
- *Answer selection persistence across Next/Previous navigation:* Verified passing in `TC06`.
- *Unanswered question counting and warning modal:* Verified passing in `TC09`.
- *Final submission confirmation receipt:* Verified passing in `TC10`.
- *Duplicate examination submission prevention (UI + URL + API HTTP 409):* Verified passing in `TC11`.
- *Question navigation boundary enforcement (Q1 and Q5 limits):* Verified passing in `TC07` and `TC08`.

---

## Jira Board Synchronization Notes
- All 3 defect reports above have been updated in `https://rehmanwork0105.atlassian.net` under project **`KAN`** (*My Software Team*) as **Bug** issues: **[KAN-4](https://rehmanwork0105.atlassian.net/browse/KAN-4)**, **[KAN-5](https://rehmanwork0105.atlassian.net/browse/KAN-5)**, and **[KAN-6](https://rehmanwork0105.atlassian.net/browse/KAN-6)**, with Start Date (`2026-11-30`), Due Dates, Assignee (`Rehman Khan`), Environment details, Labels (`bug`, `stqa-cypress`, `online-exam`), Root Cause & Suggested Fix sections, and attached Cypress failure PNG screenshots.
