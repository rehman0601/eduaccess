const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const { STUDENTS, EXAMS } = require("./data/examData");

const app = express();
const PORT = process.env.PORT || 4000;
const STORE_PATH = path.join(__dirname, "data", "store.json");

app.use(cors());
app.use(express.json());

/**
 * Load persisted submissions from local JSON store so server restarts preserve state.
 */
function loadStore() {
  try {
    if (fs.existsSync(STORE_PATH)) {
      const raw = fs.readFileSync(STORE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.submissions)) {
        return parsed;
      }
    }
  } catch (err) {
    console.error("Failed to read store.json, starting fresh:", err.message);
  }
  return { submissions: [] };
}

function saveStore(store) {
  fs.writeFileSync(STORE_PATH, JSON.stringify(store, null, 2), "utf-8");
}

let store = loadStore();

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Student login endpoint
app.post("/api/auth/login", (req, res) => {
  const { email, password } = req.body || {};

  if (!email || !password) {
    return res.status(400).json({
      message: "Email and password are required."
    });
  }

  // Note: email comparison is strictly case-sensitive here (logged as DEF-001 for QA tracking).
  const student = STUDENTS.find(
    (s) => s.email === email && s.password === password
  );

  if (!student) {
    return res.status(401).json({
      message: "Invalid email or password. Please check your credentials."
    });
  }

  const { password: _removed, ...safeStudent } = student;
  return res.json({
    token: `demo-token-${student.id}`,
    student: safeStudent
  });
});

// Get all available exams along with submission status for a student
app.get("/api/exams", (req, res) => {
  const { studentId } = req.query;

  const examSummaries = EXAMS.map((exam) => {
    const submission = studentId
      ? store.submissions.find(
          (sub) => sub.examId === exam.id && sub.studentId === studentId
        )
      : null;

    return {
      id: exam.id,
      code: exam.code,
      title: exam.title,
      subtitle: exam.subtitle,
      durationMinutes: exam.durationMinutes,
      totalQuestions: exam.totalQuestions,
      maxMarks: exam.maxMarks,
      marksPerQuestion: exam.marksPerQuestion,
      submitted: Boolean(submission),
      submission: submission || null
    };
  });

  res.json({ exams: examSummaries });
});

// Get single exam details, instructions, and questions (without answer key)
app.get("/api/exams/:examId", (req, res) => {
  const { examId } = req.params;
  const { studentId } = req.query;

  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) {
    return res.status(404).json({ message: "Examination not found." });
  }

  const existingSubmission = studentId
    ? store.submissions.find(
        (sub) => sub.examId === exam.id && sub.studentId === studentId
      )
    : null;

  const sanitizedQuestions = exam.questions.map(({ correctOption, ...rest }) => rest);

  res.json({
    exam: {
      id: exam.id,
      code: exam.code,
      title: exam.title,
      subtitle: exam.subtitle,
      durationMinutes: exam.durationMinutes,
      totalQuestions: exam.totalQuestions,
      maxMarks: exam.maxMarks,
      marksPerQuestion: exam.marksPerQuestion,
      passingMarks: exam.passingMarks,
      instructions: exam.instructions,
      questions: sanitizedQuestions
    },
    submitted: Boolean(existingSubmission),
    submission: existingSubmission || null
  });
});

// Submit an examination (with duplicate submission prevention)
app.post("/api/exams/:examId/submit", (req, res) => {
  const { examId } = req.params;
  const { studentId, answers } = req.body || {};

  if (!studentId) {
    return res.status(400).json({ message: "Student ID is required." });
  }

  const exam = EXAMS.find((e) => e.id === examId);
  if (!exam) {
    return res.status(404).json({ message: "Examination not found." });
  }

  const duplicate = store.submissions.find(
    (sub) => sub.examId === examId && sub.studentId === studentId
  );

  if (duplicate) {
    return res.status(409).json({
      message: "Examination has already been submitted. Duplicate submissions are not permitted.",
      submission: duplicate
    });
  }

  const submittedAnswers = answers && typeof answers === "object" ? answers : {};
  let answeredCount = 0;
  let correctCount = 0;

  exam.questions.forEach((question) => {
    const selected = submittedAnswers[question.id];
    if (selected) {
      answeredCount += 1;
      if (selected === question.correctOption) {
        correctCount += 1;
      }
    }
  });

  const unansweredCount = exam.totalQuestions - answeredCount;
  const score = correctCount * exam.marksPerQuestion;

  const submissionRecord = {
    submissionId: `SUB-${Date.now()}`,
    examId: exam.id,
    examCode: exam.code,
    examTitle: exam.title,
    studentId,
    totalQuestions: exam.totalQuestions,
    answeredCount,
    unansweredCount,
    correctCount,
    score,
    maxMarks: exam.maxMarks,
    answers: submittedAnswers,
    status: "Submitted",
    submittedAt: new Date().toISOString()
  };

  store.submissions.push(submissionRecord);
  saveStore(store);

  return res.status(201).json({
    message: "Examination submitted successfully.",
    submission: submissionRecord
  });
});

// Get submissions for a student
app.get("/api/submissions", (req, res) => {
  const { studentId } = req.query;
  const results = studentId
    ? store.submissions.filter((sub) => sub.studentId === studentId)
    : store.submissions;
  res.json({ submissions: results });
});

// Reset test state endpoint for Cypress E2E repeatability
app.post("/api/test/reset", (req, res) => {
  store = { submissions: [] };
  saveStore(store);
  res.json({ message: "Test store reset successfully." });
});

app.listen(PORT, () => {
  console.log(`Online Exam Backend running on http://localhost:${PORT}`);
});
