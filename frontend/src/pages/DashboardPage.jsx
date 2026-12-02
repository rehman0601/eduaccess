import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { fetchExams } from "../api";
import Navbar from "../components/Navbar";

export default function DashboardPage({ student }) {
  const navigate = useNavigate();
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const list = await fetchExams(student.id);
        if (active) setExams(list);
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
  }, [student.id]);

  return (
    <div className="app-shell">
      <Navbar student={student} />
      <main className="page-container">
        <section className="card student-banner" data-cy="student-info">
          <div>
            <span className="badge badge-primary">Active Student</span>
            <h1 style={{ margin: "8px 0 4px", fontSize: "1.4rem" }}>
              Welcome, {student.name}
            </h1>
            <div className="student-meta">
              <span>Roll No: <strong>{student.rollNumber}</strong></span>
              <span>Email: <strong>{student.email}</strong></span>
              <span>Department: <strong>{student.department}</strong></span>
              <span>{student.semester}</span>
            </div>
          </div>
        </section>

        <h2 className="section-title">Available Examinations</h2>

        {error && <div className="alert alert-danger">{error}</div>}
        {loading ? (
          <div className="card">Loading examinations...</div>
        ) : (
          <div className="exam-grid">
            {exams.map((exam) => (
              <article key={exam.id} className="card exam-card" data-cy="exam-card">
                <div>
                  <div className="exam-card-header">
                    <span className="badge badge-primary">{exam.code}</span>
                    {exam.submitted ? (
                      <span className="badge badge-success" data-cy="exam-status-submitted">
                        Submitted
                      </span>
                    ) : (
                      <span className="badge badge-warning" data-cy="exam-status-available">
                        Available
                      </span>
                    )}
                  </div>
                  <h3>{exam.title}</h3>
                  <p className="exam-subtitle">{exam.subtitle}</p>
                </div>

                <div className="exam-stats">
                  <div>
                    <div className="stat-value">{exam.durationMinutes} min</div>
                    <div className="stat-label">Duration</div>
                  </div>
                  <div>
                    <div className="stat-value">{exam.totalQuestions}</div>
                    <div className="stat-label">Questions</div>
                  </div>
                  <div>
                    <div className="stat-value">{exam.maxMarks}</div>
                    <div className="stat-label">Max Marks</div>
                  </div>
                </div>

                {exam.submitted ? (
                  <div style={{ display: "flex", gap: "10px" }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-full"
                      disabled
                      data-cy="start-exam"
                    >
                      Already Submitted
                    </button>
                    <button
                      type="button"
                      className="btn btn-primary"
                      data-cy="view-confirmation"
                      onClick={() => navigate(`/exam/${exam.id}/confirmation`)}
                    >
                      Receipt
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    className="btn btn-primary btn-full"
                    data-cy="start-exam"
                    onClick={() => navigate(`/exam/${exam.id}/instructions`)}
                  >
                    Start Examination
                  </button>
                )}
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
