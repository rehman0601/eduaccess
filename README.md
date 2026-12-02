# Online Examination System Testing (STQA Group Project)

## Project Overview
**EduAssess** is a full-stack Online Examination System built and tested for a college Software Testing and Quality Assurance (STQA) group assignment. It pairs a clean React + Vite student portal and Node.js + Express REST API with an automated Cypress end-to-end (E2E) test suite and Jira-ready defect reports.

## Technology Stack
- **Frontend:** React 19, React Router, Vite 6, Clean CSS (`frontend/src/index.css`)
- **Backend:** Node.js, Express 4, CORS, lightweight JSON file persistence (`backend/data/store.json`)
- **E2E Automation:** Cypress 14 (`cypress/e2e/online_exam.cy.js`)
- **Defect Management:** Jira (Jira-ready defect reports in `documentation/defects.md`)
- **Language:** JavaScript

## Project Structure
```text
STQA-Mini-Project/
├── backend/
│   ├── data/
│   │   └── examData.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.jsx
│   │   ├── pages/
│   │   │   ├── LoginPage.jsx
│   │   │   ├── DashboardPage.jsx
│   │   │   ├── InstructionsPage.jsx
│   │   │   ├── ExamPage.jsx
│   │   │   └── ConfirmationPage.jsx
│   │   ├── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── cypress/
│   ├── e2e/
│   │   ├── online_exam.cy.js
│   │   └── defects_verification.cy.js
│   ├── fixtures/
│   │   └── student.json
│   ├── screenshots/
│   └── support/
│       ├── commands.js
│       └── e2e.js
├── documentation/
│   ├── test-cases.md
│   ├── defects.md
│   ├── test-execution-report.md
│   └── project-report.md
├── scripts/
│   └── run-cypress.js
├── cypress.config.js
├── package.json
└── README.md
```

## Installation Instructions
Run the following commands from the project root directory:

```bash
npm install
npm --prefix backend install
npm --prefix frontend install
```

## Sample Login Credentials
- **Email:** `student@test.com`
- **Password:** `Student123`

## Running the Application
Start both the Express backend (`http://localhost:4000`) and React Vite frontend (`http://localhost:5173`):

```bash
npm run dev
```

To run them individually:
```bash
npm run dev:backend
npm run dev:frontend
```

## Executing Cypress Tests
The npm test scripts automatically start both servers, wait for readiness, and run Cypress:

- **Run Core Functional E2E Suite (`TC01`–`TC11`) Headlessly:**
  ```bash
  npm run test
  ```
- **Run Defect Verification Suite (`DEF-001`–`DEF-003`) Headlessly:**
  ```bash
  npm run test:defects
  ```
- **Run All Cypress Specs Headlessly:**
  ```bash
  npm run test:all
  ```
- **Open Interactive Cypress Test Runner:**
  ```bash
  npm run test:open
  ```

Screenshots generated during headless runs are saved under `cypress/screenshots/`.

## Documentation Deliverables
- [Test Cases](documentation/test-cases.md)
- [Jira-Ready Defect Reports](documentation/defects.md)
- [Test Execution Report](documentation/test-execution-report.md)
- [Project Report](documentation/project-report.md)
