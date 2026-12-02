# STQA Project Demo & Viva Presentation Script

**Project:** Online Examination System Testing (Cypress + Jira)  
**Target Duration:** 7–8 Minutes (plus Q&A)  
**Application URLs:** Frontend `http://127.0.0.1:5173` | Backend API `http://localhost:4000`  
**Demo Login:** `student@test.com` / `Student123`  
**Jira Project:** `https://rehmanwork0105.atlassian.net` (`KAN` — *My Software Team*)

---

## Pre-Demo Setup Checklist (Run Before Presenting)

1. Open a terminal in the project root (`STQA-Mini-Project`) and start the app:
   ```bash
   npm run dev
   ```
2. If you practiced submitting an exam earlier, reset the backend submission store so the exam is fresh (`Available`) again:
   ```bash
   curl -X POST http://localhost:4000/api/test/reset
   ```
3. Keep three browser tabs ready:
   - **Tab 1:** `http://127.0.0.1:5173/login` (EduAssess Portal)
   - **Tab 2:** Jira board showing `KAN-4`, `KAN-5`, and `KAN-6`
   - **Tab 3 (or IDE):** `cypress/e2e/online_exam.cy.js` and `cypress/screenshots/`
4. Keep a second terminal tab ready in the project root to run `npm run test` or `npm run test:open`.

---

## Part 1: Introduction & Architecture (~1 Minute)

> **What to Show:** Project folder structure in IDE (`README.md` / file tree).

**Spoken Script:**
> "Good morning/afternoon everyone. Our STQA group project is **Online Examination System Testing** using **Cypress** for end-to-end browser automation and **Jira** for defect management.
>
> Instead of testing a static mockup, we built a complete full-stack examination portal called **EduAssess**. The frontend is built with **React and Vite**, the backend REST API uses **Node.js and Express** with local JSON persistence, and our automated E2E suite is written in **Cypress**. All discovered defects are tracked as live **Bug** tickets in **Jira** with automated failure screenshots attached.
>
> Our project covers six core testing objectives: student login validation, examination instruction verification, answer selection, question-to-question navigation, unanswered question handling, and final submission confirmation with duplicate-submission prevention."

---

## Part 2: Live Portal Demonstration (~2 Minutes)

> **What to Show:** Switch to **Tab 1** (`http://127.0.0.1:5173/login`).

### Step 1 — Login Validation
- Click **Login to Portal** with empty fields first to show the validation alert, then type `student@test.com` and `Student123` and log in.

**Spoken Script:**
> "Starting at the Login page, empty or invalid credentials are blocked with clear inline error messages. Entering valid demo credentials (`student@test.com` / `Student123`) authenticates against our Express API and redirects to the Student Dashboard."

### Step 2 — Student Dashboard & Instructions
- Show the student info banner (`Aarav Sharma`, `CS-2026-042`) and the two available examination cards.
- Click **Start Examination** on the STQA exam (`CS604`).
- Point out the disabled **Start Examination Now** button, then check the acknowledgment checkbox.

**Spoken Script:**
> "On the dashboard, the student sees their profile details and available exams. Clicking **Start Examination** opens the Instructions page displaying the duration (10 minutes), 5 questions, and 20 maximum marks, along with rules against refreshing and a notice that unanswered questions are flagged before submission. Notice that **Start Examination Now** stays disabled until the student checks the acknowledgment box."

### Step 3 — Examination Interface, Navigation & Unanswered Handling
- Click **Start Examination Now**.
- Select Option **B** on Question 1, click **Next**, select Option **C** on Question 2, and click **Previous** to show Question 1's answer persisted.
- Point out the **Question Navigation Panel** (green for Answered, amber for Unanswered) and click **Submit Examination** with 3 questions still unanswered.
- Show the warning banner (`3 unanswered questions`), click **Return to Examination**, answer remaining questions (or leave as-is to demonstrate), and click **Confirm Final Submission**.

**Spoken Script:**
> "Inside the exam interface, we have a live timer, 5 multiple-choice questions, Previous/Next buttons with boundary checks, and a Question Navigation Panel showing answered versus unanswered questions. When I select an answer on Question 1, move to Question 2, and come back, the selection persists.
>
> If I click **Submit Examination** while 3 questions are still unanswered, the portal shows a confirmation modal highlighting the exact unanswered count and lets the student return to the exam. Confirming final submission redirects to the Submission Receipt with a unique Submission ID, provisional score, and `Submitted` status—and both the UI and backend (`409 Conflict`) block any duplicate attempt."

---

## Part 3: Cypress End-to-End Automation (~2 Minutes)

> **What to Show:** Open `cypress/e2e/online_exam.cy.js` and `cypress/support/commands.js`, then run `npm run test` (or `npm run test:open` if you want to show the live browser runner).

**Spoken Script:**
> "Next, let's look at our Cypress automation. Rather than fragile CSS class selectors, we added dedicated `data-cy` attributes across every interactive element—such as `data-cy="email"`, `data-cy="option-A"`, and `data-cy="confirm-submit"`. Repeated flows like resetting the backend store, logging in, and starting an exam are extracted into reusable custom commands in `cypress/support/commands.js`.
>
> Our main spec `cypress/e2e/online_exam.cy.js` automates all 11 required test cases, `TC01` through `TC11`, with explicit assertions like `should("be.visible")`, `should("be.checked")`, `should("contain")`, and `should("have.length")`."

- Run in terminal:
  ```bash
  npm run test
  ```
- Point out the summary table (`11 passing`, `0 failing`) and show `cypress/screenshots/online_exam.cy.js/`.

**Spoken Script:**
> "Running `npm run test` automatically starts both servers, waits until they are healthy, executes all 11 test cases headlessly, and captures milestone screenshots under `cypress/screenshots/online_exam.cy.js/`—all 11 core tests pass."

---

## Part 4: Defect Reproduction & Jira Management (~2 Minutes)

> **What to Show:** Open `cypress/e2e/defects_verification.cy.js`, `documentation/defects.md`, and **Tab 2** (Jira board).

**Spoken Script:**
> "For defect management, we didn't fabricate fake bug reports. Instead, we wrote a dedicated defect verification suite (`cypress/e2e/defects_verification.cy.js`) that tests three genuine edge-case defects still present in the portal:
> 1. **DEF-001 (`KAN-4`):** Case-sensitive email matching rejects uppercase valid emails like `STUDENT@TEST.COM`.
> 2. **DEF-002 (`KAN-5`):** Refreshing the browser during an active exam wipes selected answers without a warning prompt.
> 3. **DEF-003 (`KAN-6`):** Once an MCQ radio button is clicked, there is no **Clear Response** button to deselect it."

- Optional live run (takes ~28 seconds):
  ```bash
  npm run test:defects
  ```
- Switch to **Jira (`KAN-4`, `KAN-5`, `KAN-6`)**:

**Spoken Script:**
> "Each failure automatically generates a Cypress failure screenshot, which we attached directly to our Jira **Bug** tickets—`KAN-4`, `KAN-5`, and `KAN-6`—in our Jira project. Each ticket includes full reproduction steps, expected vs. actual results, environment details, root cause, suggested fix, start and due dates, and the screenshot evidence."

---

## Part 5: Conclusion & Group Division (~30 Seconds)

**Spoken Script:**
> "In summary, our portal passes all 11 core functional E2E tests while our Jira board tracks the 3 verified edge-case bugs for the next sprint. All test cases, execution metrics, and defect reports are documented under `documentation/`. Thank you—we're happy to take any questions."

### Suggested 4-Member Presentation Split
| Presenter | Section to Present |
| :--- | :--- |
| **Member 1** | Part 1 (Introduction & Architecture) + Part 2 Steps 1–2 (Login, Dashboard, Instructions) |
| **Member 2** | Part 2 Step 3 (Exam Interface, Navigation, Unanswered Warning, Duplicate Prevention) |
| **Member 3** | Part 3 (Cypress `data-cy` Strategy, Custom Commands, Live `npm run test` Run & Screenshots) |
| **Member 4** | Part 4 (Defect Verification Suite, Live Jira Tickets `KAN-4`–`KAN-6`) + Part 5 (Conclusion) |

---

## Viva Q&A Cheat Sheet (Likely Instructor Questions)

1. **Why did you use `data-cy` attributes instead of CSS classes or IDs?**
   - CSS classes change frequently during UI styling updates. `data-cy` attributes decouple test selectors from visual styling, making Cypress tests resilient and maintainable.
2. **How do you ensure your Cypress tests are independent and repeatable?**
   - Our `beforeEach` hook calls `cy.resetTestStore()`, which invokes `POST /api/test/reset` on the backend to clear previous submissions before every test case.
3. **How is duplicate submission prevented?**
   - At three layers: (1) the Dashboard disables the Start button once `submitted` is true, (2) direct navigation to `/exam/:examId` or `/instructions` renders a duplicate-submission guard, and (3) `POST /api/exams/:examId/submit` rejects repeat submissions with HTTP `409 Conflict`.
4. **What is the difference between Severity and Priority? Give an example from your project.**
   - **Severity** measures technical/user impact on the system; **Priority** measures how urgently it should be fixed. For example, **DEF-002 (`KAN-5`)** is High Severity & High Priority because refreshing loses all student answers, whereas **DEF-003 (`KAN-6`)** is Medium Severity & Low Priority because students can still change between options A–D even without a Clear Response button.
5. **Why does `defects_verification.cy.js` fail when `online_exam.cy.js` passes?**
   - `online_exam.cy.js` tests the 11 core functional requirements (`TC01`–`TC11`), which all pass. `defects_verification.cy.js` specifically asserts the expected fixes for our 3 open Jira bugs (`KAN-4`–`KAN-6`) so they fail reproducibly and generate screenshot evidence until fixed.
6. **What does `scripts/run-cypress.js` do?**
   - It polls the backend `/api/health` endpoint until Express is ready and clears `ELECTRON_RUN_AS_NODE` from the child process environment so Cypress launches reliably from IDE-integrated terminals as well as standard shells.
