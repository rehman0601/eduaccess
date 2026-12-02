import React from "react";
import { useNavigate } from "react-router-dom";
import { clearStoredStudent } from "../api";

export default function Navbar({ student }) {
  const navigate = useNavigate();

  function handleLogout() {
    clearStoredStudent();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="navbar-brand">
        <span className="brand-badge">STQA</span>
        <span>EduAssess Online Examination Portal</span>
      </div>
      {student && (
        <div className="navbar-right">
          <span className="navbar-user" data-cy="navbar-student-name">
            {student.name} ({student.rollNumber})
          </span>
          <button
            type="button"
            className="btn btn-outline-light"
            data-cy="logout-btn"
            onClick={handleLogout}
          >
            Logout
          </button>
        </div>
      )}
    </header>
  );
}
