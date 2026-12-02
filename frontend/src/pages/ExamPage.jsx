import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchExamDetails, submitExamination } from "../api";
import Navbar from "../components/Navbar";

function formatTimer(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

export default function ExamPage({ student }) {
  const { examId } = useParams();
  const navigate = useNavigate();

  const [exam, setExam] = useState(null);
  const [alreadySubmitted, setAlreadySubmitted] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  // Note: answers are kept in React state without sessionStorage persistence or beforeunload guard (DEF-002).
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(600);
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await fetchExamDetails(examId, student.id);
        if (active) {
          setExam(data.exam);
          setAlreadySubmitted(data.submitted);
          setSecondsLeft(data.exam.durationMinutes * 60);
        }
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, [examId, student.id]);

  useEffect(() => {
    if (!exam || alreadySubmitted) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [exam, alreadySubmitted]);

  if (loading) {
    return (
      <div className="app-shell">
        <Navbar student={student} />
        <main className="page-container">
          <div className="card">Loading examination questions...</div>
        </main>
      </div>
    );
  }

  if (error || !exam) {
    return (
      <div className="app-shell">
        <Navbar student={student} />
        <main className="page-container">
          <div className="alert alert-danger">{error || "Examination not found."}</div>
        </main>
      </div>
    );
  }

  if (alreadySubmitted) {
    return (
      <div className="app-shell">
        <Navbar student={student} />
        <main className="page-container page-container-narrow">
          <div className="card" data-cy="duplicate-guard">
            <div className="alert alert-warning">
              This examination has already been submitted. Duplicate submissions are not allowed.
            </div>
            <div className="actions-row">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate("/dashboard")}
              >
                Back to Dashboard
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => navigate(`/exam/${exam.id}/confirmation`)}
              >
                View Submission Receipt
              </button>
            </div>
          </div>
        </main>
      </div>
    );
  }

  const questions = exam.questions;
  const currentQuestion = questions[currentIndex];
  const answeredCount = questions.filter((q) => Boolean(answers[q.id])).length;
  const unansweredCount = questions.length - answeredCount;
  const selectedOption = answers[currentQuestion.id] || "";

  function handleSelectOption(optionKey) {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionKey
    }));
  }

  function handlePrevious() {
    if (currentIndex > 0) {
      setCurrentIndex((prev) => prev - 1);
    }
  }

  function handleNext() {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    }
  }

  async function handleConfirmSubmit() {
    if (submitting) return;
    setSubmitting(true);
    setSubmitError("");
    try {
      const submission = await submitExamination(exam.id, student.id, answers);
      navigate(`/exam/${exam.id}/confirmation`, { state: { submission } });
    } catch (err) {
      setSubmitError(err.message);
      setSubmitting(false);
    }
  }

  return (
    <div className="app-shell">
      <Navbar student={student} />
      <main className="page-container">
        <div className="exam-topbar">
          <div>
            <span className="badge badge-primary">{exam.code}</span>
            <h1 style={{ margin: "4px 0 0", fontSize: "1.25rem" }}>{exam.title}</h1>
          </div>
          <div className="timer-pill" data-cy="exam-timer">
            Time Remaining: {formatTimer(secondsLeft)}
          </div>
        </div>

        <div className="exam-layout">
          <section className="card" data-cy="question-card">
            <div className="question-header">
              <span className="badge badge-primary" data-cy="question-number">
                Question {currentQuestion.number} of {questions.length}
              </span>
              <span className="exam-subtitle">
                Marks: {exam.marksPerQuestion}
              </span>
            </div>

            <p className="question-text" data-cy="question-text">
              {currentQuestion.text}
            </p>

            <div className="options-list">
              {Object.entries(currentQuestion.options).map(([key, label]) => {
                const isSelected = selectedOption === key;
                return (
                  <label
                    key={key}
                    className={`option-item ${isSelected ? "selected" : ""}`}
                    data-cy={`option-label-${key}`}
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestion.id}`}
                      value={key}
                      checked={isSelected}
                      onChange={() => handleSelectOption(key)}
                      data-cy={`option-${key}`}
                    />
                    <span className="option-key">{key}.</span>
                    <span>{label}</span>
                  </label>
                );
              })}
            </div>

            <div className="question-footer">
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handlePrevious}
                disabled={currentIndex === 0}
                data-cy="previous-btn"
              >
                Previous
              </button>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleNext}
                disabled={currentIndex === questions.length - 1}
                data-cy="next-btn"
              >
                Next
              </button>
            </div>
          </section>

          <aside className="card" data-cy="question-nav-panel">
            <h2 style={{ margin: "0 0 8px", fontSize: "1rem" }}>Question Navigation</h2>
            <p className="exam-subtitle">
              Answered:{" "}
              <strong data-cy="answered-count">{answeredCount}</strong> / {questions.length}
              {" • "}
              Unanswered:{" "}
              <strong data-cy="unanswered-count">{unansweredCount}</strong>
            </p>

            <div className="nav-panel-grid">
              {questions.map((q, idx) => {
                const isAnswered = Boolean(answers[q.id]);
                const isCurrent = idx === currentIndex;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    className={`nav-q-btn ${isAnswered ? "answered" : "unanswered"} ${
                      isCurrent ? "current" : ""
                    }`}
                    data-cy={`nav-question-${q.number}`}
                    data-status={isAnswered ? "answered" : "unanswered"}
                    aria-label={`Go to question ${q.number}`}
                  >
                    {q.number}
                  </button>
                );
              })}
            </div>

            <div className="legend-row">
              <div className="legend-item">
                <span className="legend-dot answered" />
                <span>Answered</span>
              </div>
              <div className="legend-item">
                <span className="legend-dot unanswered" />
                <span>Unanswered</span>
              </div>
            </div>

            <button
              type="button"
              className="btn btn-success btn-full"
              data-cy="submit-exam"
              onClick={() => {
                setSubmitError("");
                setShowSubmitModal(true);
              }}
            >
              Submit Examination
            </button>
          </aside>
        </div>
      </main>

      {showSubmitModal && (
        <div className="modal-backdrop" role="dialog" aria-modal="true" data-cy="submit-modal">
          <div className="modal-card">
            <h2>Confirm Examination Submission</h2>
            <p className="exam-subtitle">
              Review your progress before finalizing. You cannot modify answers after submission.
            </p>

            {unansweredCount > 0 && (
              <div className="alert alert-warning" style={{ marginTop: "14px" }} data-cy="modal-warning">
                Warning: You have <strong>{unansweredCount}</strong> unanswered question
                {unansweredCount > 1 ? "s" : ""}. Are you sure you want to submit?
              </div>
            )}

            {submitError && (
              <div className="alert alert-danger" style={{ marginTop: "12px" }} data-cy="submit-error">
                {submitError}
              </div>
            )}

            <table className="summary-table">
              <tbody>
                <tr>
                  <td>Total Questions</td>
                  <td>{questions.length}</td>
                </tr>
                <tr>
                  <td>Answered Questions</td>
                  <td data-cy="modal-answered-count">{answeredCount}</td>
                </tr>
                <tr>
                  <td>Unanswered Questions</td>
                  <td data-cy="modal-unanswered-count">{unansweredCount}</td>
                </tr>
              </tbody>
            </table>

            <div className="actions-row">
              <button
                type="button"
                className="btn btn-secondary"
                data-cy="return-to-exam"
                disabled={submitting}
                onClick={() => setShowSubmitModal(false)}
              >
                Return to Examination
              </button>
              <button
                type="button"
                className="btn btn-success"
                data-cy="confirm-submit"
                disabled={submitting}
                onClick={handleConfirmSubmit}
              >
                {submitting ? "Submitting..." : "Confirm Final Submission"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
