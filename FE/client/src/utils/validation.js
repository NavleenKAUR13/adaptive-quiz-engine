// Same rules as Phase 2 js/validation.js — each function returns an error string ("" = valid).
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const required = (v) => (!(v || "").trim() ? "This field is required." : "");
export const email = (v) => (!(v || "").trim() ? "This field is required." : !EMAIL_RE.test(v.trim()) ? "Please enter a valid email address." : "");
export const loginPassword = (v) => (!v ? "This field is required." : "");
export const strongPassword = (v) => {
  if (!v) return "This field is required.";
  const ok = v.length >= 8 && /[A-Z]/.test(v) && /[a-z]/.test(v) && /[0-9]/.test(v) && /[^A-Za-z0-9]/.test(v);
  return ok ? "" : "Password must contain at least 8 characters, including uppercase, lowercase, number and special character.";
};
export const confirm = (v, pw) => (!v ? "This field is required." : v !== pw ? "Passwords do not match." : "");
