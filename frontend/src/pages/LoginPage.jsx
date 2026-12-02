import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginStudent, setStoredStudent } from "../api";

export default function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    if (!email || !password) {
      setError("Please enter both student email and password.");
      return;
    }

    setLoading(true);
    try {
      const data = await loginStudent(email, password);
      setStoredStudent(data.student);
      onLogin(data.student);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">
        <div className="login-header">
          <span className="brand-badge">EduAssess</span>
          <h1>Student Portal Login</h1>
          <p>Sign in to access your scheduled online examinations</p>
        </div>

        {error && (
          <div className="alert alert-danger" role="alert" data-cy="login-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label htmlFor="email">Student Email</label>
            <input
              id="email"
              type="email"
              className="form-input"
              placeholder="student@test.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-cy="email"
              autoComplete="email"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              type="password"
              className="form-input"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-cy="password"
              autoComplete="current-password"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-full"
            disabled={loading}
            data-cy="login-btn"
          >
            {loading ? "Signing in..." : "Login to Portal"}
          </button>
        </form>

        <div className="demo-credentials" data-cy="demo-credentials">
          <strong>Demo Student Credentials:</strong>
          <div>Email: <code>student@test.com</code></div>
          <div>Password: <code>Student123</code></div>
        </div>
      </div>
    </div>
  );
}
