import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchExamDetails } from "../api";
import Navbar from "../components/Navbar";

export default function InstructionsPage({ student }) {
  const { examId } = useParams();
  const navigate = useNavigate();
  const [exam, setExam] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [acknowledged, setAcknowledged] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const data = await fetchExamDetails(examId, student.id);
        if (active) {
          setExam(data.exam);
          setSubmitted(data.submitted);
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

  return (
    <div className="app-shell">
      <Navbar student={student} />
      <main className="page-container page-container-narrow">
        {loading && <div className="card">Loading examination instructions...</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        {exam && (
          <section className="card" data-cy="instructions-card">
            <span className="badge badge-primary">{exam.code} • Examination Instructions</span>
            <h1 style={{ margin: "10px 0 4px" }}>{exam.title}</h1>
            <p className="exam-subtitle">{exam.subtitle}</p>

            <div className="exam-stats" style={{ marginTop: "20px" }}>
              <div data-cy="meta-duration">
                <div className="stat-value">{exam.durationMinutes} Minutes</div>
                <div className="stat-label">Examination Duration</div>
              </div>
              <div data-cy="meta-questions">
                <div className="stat-value">{exam.totalQuestions} Questions</div>
                <div className="stat-label">Total Questions</div>
              </div>
              <div data-cy="meta-marks">
                <div className="stat-value">{exam.maxMarks} Marks</div>
                <div className="stat-label">Maximum Marks</div>
              </div>
            </div>

            {submitted ? (
              <div className="alert alert-warning" style={{ marginTop: "20px" }} data-cy="already-submitted-alert">
                You have already submitted this examination. Duplicate attempts are not permitted.
                <div style={{ marginTop: "12px" }}>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate("/dashboard")}
                  >
                    Back to Dashboard
                  </button>
                </div>
              </div>
            ) : (
              <>
                <h2 style={{ fontSize: "1.05rem", marginTop: "24px" }}>
                  Please read the instructions carefully before starting:
                </h2>
                <ul className="instructions-list" data-cy="instructions-list">
                  {exam.instructions.map((rule, idx) => (
                    <li key={idx}>{rule}</li>
                  ))}
                </ul>

                <label className="acknowledge-box">
                  <input
                    type="checkbox"
                    checked={acknowledged}
                    onChange={(e) => setAcknowledged(e.target.checked)}
                    data-cy="acknowledge-checkbox"
                  />
                  <span>
                    I have read and understood all examination instructions, and I agree not to
                    refresh or close the examination window during the test.
                  </span>
                </label>

                <div className="actions-row">
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => navigate("/dashboard")}
                    data-cy="back-dashboard-btn"
                  >
                    Back to Dashboard
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={!acknowledged}
                    data-cy="begin-exam-btn"
                    onClick={() => navigate(`/exam/${exam.id}`)}
                  >
                    Start Examination Now
                  </button>
                </div>
              </>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
