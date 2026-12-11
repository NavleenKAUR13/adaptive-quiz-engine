// Read-only helpers ported from Phase 2 js/progress.js. The SM-2 maths itself stays on the server.
const sm2List = (data) => Object.values(data.sm2 || {});

export const countMastered = (data) => sm2List(data).filter((s) => s.reps >= 2 && s.lastResult === "right").length;

export function subjectAccuracy(data, subject) {
  const attempts = data.history.filter((a) => a.subject === subject);
  const totalQ = attempts.reduce((s, a) => s + a.total, 0);
  const totalC = attempts.reduce((s, a) => s + a.score, 0);
  return totalQ ? Math.round((totalC / totalQ) * 100) : 0;
}

export function overallStats(data) {
  const attempts = data.history.length;
  const questionsAnswered = data.history.reduce((s, a) => s + a.total, 0);
  const correct = data.history.reduce((s, a) => s + a.score, 0);
  return {
    attempts, questionsAnswered,
    accuracy: questionsAnswered ? Math.round((correct / questionsAnswered) * 100) : 0,
    mastered: countMastered(data),
    needsReview: sm2List(data).filter((s) => s.lastResult === "wrong").length,
    learning: sm2List(data).filter((s) => s.lastResult === "right" && s.reps < 2).length,
    subjectsActive: new Set(data.history.map((a) => a.subject)).size,
  };
}

export const dueQuestions = (data) => Object.keys(data.sm2 || {}).filter((id) => data.sm2[id].nextReview <= Date.now());

export const attemptsForSubject = (data, subject) => data.history.filter((a) => a.subject === subject).length;
