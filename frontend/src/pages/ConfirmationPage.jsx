import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { fetchExamDetails } from "../api";
import Navbar from "../components/Navbar";

export default function ConfirmationPage({ student }) {
  const { examId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const [submission, setSubmission] = useState(location.state?.submission || null);
  const [loading, setLoading] = useState(!location.state?.submission);
  const [error, setError] = useState("");

  useEffect(() => {
    if (submission) return;
    let active = true;
    async function load() {
      try {
        const data = await fetchExamDetails(examId, student.id);
        if (active) {
          if (data.submission) {
            setSubmission(data.submission);
          } else {
            setError("No submission record found for this examination.");
          }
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
  }, [examId, student.id, submission]);

  return (
    <div className="app-shell">
      <Navbar student={student} />
      <main className="page-container page-container-narrow">
        {loading && <div className="card">Loading submission receipt...</div>}
        {error && (
          <div className="card">
            <div className="alert alert-danger">{error}</div>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        )}

        {submission && (
          <section className="card" data-cy="confirmation-card">
            <div className="confirmation-icon">✓</div>
            <h1 style={{ margin: "0 0 6px" }}>Examination Submitted Successfully</h1>
            <p className="exam-subtitle">
              Your responses have been recorded and locked. Duplicate submissions are disabled.
            </p>

            <table className="summary-table" style={{ marginTop: "24px" }}>
              <tbody>
                <tr>
                  <td>Submission ID</td>
                  <td data-cy="submission-id">{submission.submissionId}</td>
                </tr>
                <tr>
                  <td>Examination</td>
                  <td>{submission.examTitle} ({submission.examCode})</td>
                </tr>
                <tr>
                  <td>Student</td>
                  <td>{student.name} ({student.rollNumber})</td>
                </tr>
                <tr>
                  <td>Status</td>
                  <td data-cy="submission-status">{submission.status}</td>
                </tr>
                <tr>
                  <td>Total Questions</td>
                  <td>{submission.totalQuestions}</td>
                </tr>
                <tr>
                  <td>Answered Questions</td>
                  <td data-cy="confirmed-answered">{submission.answeredCount}</td>
                </tr>
                <tr>
                  <td>Unanswered Questions</td>
                  <td data-cy="confirmed-unanswered">{submission.unansweredCount}</td>
                </tr>
                <tr>
                  <td>Provisional Score</td>
                  <td data-cy="confirmed-score">
                    {submission.score} / {submission.maxMarks}
                  </td>
                </tr>
                <tr>
                  <td>Submitted At</td>
                  <td>{new Date(submission.submittedAt).toLocaleString()}</td>
                </tr>
              </tbody>
            </table>

            <button
              type="button"
              className="btn btn-primary"
              data-cy="back-to-dashboard"
              onClick={() => navigate("/dashboard")}
            >
              Return to Student Dashboard
            </button>
          </section>
        )}
      </main>
    </div>
  );
}
