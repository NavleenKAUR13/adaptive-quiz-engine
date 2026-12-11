// Centralised Axios service: every call to the existing Express API goes through here.
import axios from "axios";

const K_TOKEN = "quizzy_token_v2"; // same keys as Phase 2
const K_USER = "quizzy_user_v2";

export const session = {
  getToken: () => sessionStorage.getItem(K_TOKEN),
  getUser() { try { return JSON.parse(sessionStorage.getItem(K_USER)); } catch { return null; } },
  set(token, user) { sessionStorage.setItem(K_TOKEN, token); sessionStorage.setItem(K_USER, JSON.stringify(user)); },
  setUser: (user) => sessionStorage.setItem(K_USER, JSON.stringify(user)),
  clear() { sessionStorage.removeItem(K_TOKEN); sessionStorage.removeItem(K_USER); },
};

export class ApiError extends Error {
  constructor(status, code, message, details) { super(message); this.status = status; this.code = code; this.details = details; }
}

export const messageOf = (e) =>
  e && e.details && e.details.length ? e.message.replace(/\.$/, "") + ": " + e.details.join("; ") : (e && e.message) || "Something went wrong.";

const http = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || "/api", timeout: 15000 });

// attach the JWT to every request
http.interceptors.request.use((config) => {
  const token = session.getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// unwrap { success, data } and turn failures into ApiError
http.interceptors.response.use(
  (res) => res.data.data,
  (err) => {
    if (!err.response) throw new ApiError(0, "NETWORK", "Can't reach the server. Check your connection and that the backend is running.");
    const body = err.response.data && err.response.data.error ? err.response.data.error : {};
    const e = new ApiError(err.response.status, body.code || "HTTP_" + err.response.status, body.message || `Request failed (${err.response.status}).`, body.details);
    if (err.response.status === 401 && ["TOKEN_EXPIRED", "TOKEN_INVALID", "AUTH_REQUIRED"].includes(e.code)) {
      session.clear();
      window.dispatchEvent(new CustomEvent("quizzy:unauthorized", { detail: e.code }));
    }
    throw e;
  }
);

export const api = {
  // auth
  register: (name, email, password) => http.post("/auth/register", { name, email, password }),
  login: (email, password) => http.post("/auth/login", { email, password }),
  me: () => http.get("/auth/me"),
  updateName: (name) => http.patch("/auth/me", { name }),
  // student data
  myData: () => http.get("/me/data"),
  getDue: (subject, test) => http.get("/questions/due", { params: { subject, test } }),
  answer: (payload) => http.post("/questions/answer", payload),
  submitAttempt: (payload) => http.post("/attempts", payload),
  leaderboard: () => http.get("/leaderboard"),
  publicStats: () => http.get("/public/stats"),
  subjects: () => http.get("/subjects"),
  // teacher
  teacherList: (params) => http.get("/teacher/questions", { params }),
  teacherCreate: (payload) => http.post("/teacher/questions", payload),
  teacherUpdate: (id, payload) => http.put(`/teacher/questions/${encodeURIComponent(id)}`, payload),
  teacherRemove: (id) => http.delete(`/teacher/questions/${encodeURIComponent(id)}`),
  teacherSubjects: () => http.get("/teacher/subjects"),
  teacherSubjectCreate: (payload) => http.post("/teacher/subjects", payload),
  teacherSubjectUpdate: (key, payload) => http.put(`/teacher/subjects/${encodeURIComponent(key)}`, payload),
  teacherSubjectRemove: (key) => http.delete(`/teacher/subjects/${encodeURIComponent(key)}`),
  teacherSubjectRestore: (key) => http.post(`/teacher/subjects/${encodeURIComponent(key)}/restore`),
};
