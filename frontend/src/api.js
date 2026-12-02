const STORAGE_KEY = "stqa_exam_student";

export function getStoredStudent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function setStoredStudent(student) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(student));
}

export function clearStoredStudent() {
  localStorage.removeItem(STORAGE_KEY);
}

export async function loginStudent(email, password) {
  const res = await fetch("/api/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Login failed");
  }
  return data;
}

export async function fetchExams(studentId) {
  const res = await fetch(`/api/exams?studentId=${encodeURIComponent(studentId)}`);
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to load examinations");
  }
  return data.exams;
}

export async function fetchExamDetails(examId, studentId) {
  const res = await fetch(
    `/api/exams/${encodeURIComponent(examId)}?studentId=${encodeURIComponent(studentId)}`
  );
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.message || "Failed to load examination details");
  }
  return data;
}

export async function submitExamination(examId, studentId, answers) {
  const res = await fetch(`/api/exams/${encodeURIComponent(examId)}/submit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ studentId, answers })
  });
  const data = await res.json();
  if (!res.ok) {
    const err = new Error(data.message || "Failed to submit examination");
    err.status = res.status;
    throw err;
  }
  return data.submission;
}
