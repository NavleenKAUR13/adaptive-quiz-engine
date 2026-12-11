// Keeps the shared SUBJECTS array (utils/constants.js) in sync with MongoDB via GET /api/subjects.
// The array is mutated in place, so existing pages that import SUBJECTS keep working unchanged.
import { api } from "../services/api.js";
import { SUBJECTS } from "./constants.js";

const listeners = new Set();
export const subscribeSubjects = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };

export async function refreshSubjects() {
  try {
    const { subjects } = await api.subjects();
    if (!subjects.length) return;
    const same = subjects.length === SUBJECTS.length && subjects.every((s, i) => JSON.stringify(s) === JSON.stringify(SUBJECTS[i]));
    if (same) return;
    SUBJECTS.splice(0, SUBJECTS.length, ...subjects);
    listeners.forEach((fn) => fn());
  } catch { /* offline/backend down: keep the current list */ }
}
