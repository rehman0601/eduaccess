const STUDENTS = [
  {
    id: "STU-2026-001",
    name: "Aarav Sharma",
    email: "student@test.com",
    password: "Student123",
    rollNumber: "CS-2026-042",
    department: "Computer Science & Engineering",
    semester: "Semester 6"
  }
];

const EXAMS = [
  {
    id: "exam-stqa-101",
    code: "CS604",
    title: "Software Testing & Quality Assurance (STQA)",
    subtitle: "Mid-Semester Objective Assessment",
    durationMinutes: 10,
    totalQuestions: 5,
    maxMarks: 20,
    marksPerQuestion: 4,
    passingMarks: 8,
    instructions: [
      "The total duration of this examination is 10 minutes.",
      "This examination consists of 5 multiple-choice questions carrying 4 marks each (Maximum Marks: 20).",
      "Do not refresh or close the examination browser window while the test is in progress.",
      "You can navigate between questions using the Previous/Next buttons or the Question Navigation Panel.",
      "Any unanswered questions will be highlighted and reported to you before final submission.",
      "Once submitted, the examination cannot be retaken or submitted again."
    ],
    questions: [
      {
        id: "q1",
        number: 1,
        text: "Which testing level focuses on verifying the interaction between integrated modules or components?",
        options: {
          A: "Unit Testing",
          B: "Integration Testing",
          C: "Acceptance Testing",
          D: "Regression Testing"
        },
        correctOption: "B"
      },
      {
        id: "q2",
        number: 2,
        text: "In software testing, what is the primary purpose of Boundary Value Analysis (BVA)?",
        options: {
          A: "To test internal code branches and loops",
          B: "To measure application response time under heavy load",
          C: "To detect defects at the edges of input equivalence partitions",
          D: "To verify database schema normalization"
        },
        correctOption: "C"
      },
      {
        id: "q3",
        number: 3,
        text: "Which Cypress command is recommended for making reliable assertions on DOM elements with automatic retry?",
        options: {
          A: "cy.pause()",
          B: "cy.should()",
          C: "cy.wait(5000)",
          D: "cy.log()"
        },
        correctOption: "B"
      },
      {
        id: "q4",
        number: 4,
        text: "In Jira defect tracking, what does the 'Severity' field primarily indicate?",
        options: {
          A: "The order in which a developer prefers to fix bugs",
          B: "The technical impact of the defect on the system functionality",
          C: "The total number of test cases written in a sprint",
          D: "The name of the tester who closed the ticket"
        },
        correctOption: "B"
      },
      {
        id: "q5",
        number: 5,
        text: "What distinguishes Smoke Testing from Regression Testing?",
        options: {
          A: "Smoke testing verifies critical build stability before deeper testing",
          B: "Smoke testing is only performed after production deployment",
          C: "Regression testing never uses automated test scripts",
          D: "Smoke testing replaces all user acceptance testing"
        },
        correctOption: "A"
      }
    ]
  },
  {
    id: "exam-web-102",
    code: "CS608",
    title: "Web Engineering & E2E Automation",
    subtitle: "Unit Practice Assessment",
    durationMinutes: 10,
    totalQuestions: 5,
    maxMarks: 20,
    marksPerQuestion: 4,
    passingMarks: 8,
    instructions: [
      "The total duration of this examination is 10 minutes.",
      "This examination consists of 5 multiple-choice questions carrying 4 marks each (Maximum Marks: 20).",
      "Do not refresh or close the examination browser window while the test is in progress.",
      "Unanswered questions will be clearly identified during the submission review step.",
      "Each student is permitted only one final submission per examination."
    ],
    questions: [
      {
        id: "wq1",
        number: 1,
        text: "Which HTTP status code appropriately indicates a duplicate resource submission conflict?",
        options: {
          A: "200 OK",
          B: "201 Created",
          C: "404 Not Found",
          D: "409 Conflict"
        },
        correctOption: "D"
      },
      {
        id: "wq2",
        number: 2,
        text: "Why are data-cy attributes preferred over CSS class names in Cypress E2E tests?",
        options: {
          A: "They reduce JavaScript bundle size",
          B: "They decouple test selectors from styling and layout changes",
          C: "They automatically encrypt user input",
          D: "They are required by React to render components"
        },
        correctOption: "B"
      },
      {
        id: "wq3",
        number: 3,
        text: "In React, which hook is commonly used to manage local component state?",
        options: {
          A: "useState",
          B: "useFetch",
          C: "useRouter",
          D: "useCompile"
        },
        correctOption: "A"
      },
      {
        id: "wq4",
        number: 4,
        text: "Which Express middleware parses incoming JSON request bodies?",
        options: {
          A: "express.static()",
          B: "express.json()",
          C: "express.router()",
          D: "express.cors()"
        },
        correctOption: "B"
      },
      {
        id: "wq5",
        number: 5,
        text: "What does idempotency in an exam submission API prevent?",
        options: {
          A: "Slow page rendering on mobile browsers",
          B: "Duplicate submission records caused by repeated requests",
          C: "Syntax errors in HTML templates",
          D: "Missing CSS stylesheets"
        },
        correctOption: "B"
      }
    ]
  }
];

module.exports = {
  STUDENTS,
  EXAMS
};
