import React, { useState } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { getStoredStudent } from "./api";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import InstructionsPage from "./pages/InstructionsPage";
import ExamPage from "./pages/ExamPage";
import ConfirmationPage from "./pages/ConfirmationPage";

function ProtectedRoute({ student, children }) {
  if (!student) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  const [student, setStudent] = useState(() => getStoredStudent());

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage onLogin={setStudent} />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute student={student}>
              <DashboardPage student={student} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exam/:examId/instructions"
          element={
            <ProtectedRoute student={student}>
              <InstructionsPage student={student} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exam/:examId"
          element={
            <ProtectedRoute student={student}>
              <ExamPage student={student} />
            </ProtectedRoute>
          }
        />
        <Route
          path="/exam/:examId/confirmation"
          element={
            <ProtectedRoute student={student}>
              <ConfirmationPage student={student} />
            </ProtectedRoute>
          }
        />
        <Route
          path="*"
          element={<Navigate to={student ? "/dashboard" : "/login"} replace />}
        />
      </Routes>
    </BrowserRouter>
  );
}
