import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import TestRow from "../components/TestRow.jsx";
import PremiumModal from "../components/PremiumModal.jsx";
import { Loading, ErrorBox } from "../components/Loading.jsx";
import useUserData from "../hooks/useUserData.js";
import { SUBJECTS, TEST_SIZE, Q_SECONDS } from "../utils/constants.js";
import { attemptsForSubject } from "../utils/stats.js";

export default function TestSelection() {
  const { subject: subjectParam } = useParams();
  const navigate = useNavigate();
  const { data, loading, error } = useUserData();
  const [showPremium, setShowPremium] = useState(false);
  const [chapter, setChapter] = useState("All topics");
  const [difficulty, setDifficulty] = useState("Mixed");

  const subject = SUBJECTS.some((s) => s.key === subjectParam) ? subjectParam : SUBJECTS[0].key;

  const head = (
    <div className="page-head">
      <div><span className="pill">Step 1 of 2</span><h2 style={{ marginTop: 12 }}>Choose your test</h2><p className="small">{subject} — choose a test to start.</p></div>
      <Link className="small link" to="/subjects">← Back to subjects</Link>
    </div>
  );
  if (loading) return <>{head}<Loading /></>;
  if (error || !data) return <>{head}<ErrorBox message={error || "Could not load your data."} /></>;

  const doneCount = attemptsForSubject(data, subject);

  const startTest = (n) => {
    const premiumLocked = n >= 3 && !data.subscribed;
    const sequenceLocked = doneCount < n && doneCount + 1 !== n;
    if (premiumLocked) return setShowPremium(true);
    if (sequenceLocked) return toast.warning(`Complete Test ${n - 1} first.`);
    navigate(`/quiz/${encodeURIComponent(subject)}?test=${n}`);
  };

  return (
    <>
      {head}
      <div className="grid g3">
        <div className="card card-hover"><div className="icon-chip">⚡</div><h3 style={{ marginTop: 12 }}>Quick practice</h3><p className="small">Short untimed set for revision.</p></div>
        <div className="card card-hover"><div className="icon-chip" style={{ background: "var(--lemon)" }}>⏳</div><h3 style={{ marginTop: 12 }}>Timed test</h3><p className="small">Exam-style attempt with a countdown.</p></div>
        <div className="card card-hover"><div className="icon-chip" style={{ background: "var(--accent-soft)" }}>🏁</div><h3 style={{ marginTop: 12 }}>Challenge</h3><p className="small">Compete on the shared leaderboard.</p></div>
      </div>

      <div className="grid g2" style={{ marginTop: 22 }}>
        <section className="card">
          <h3>Test settings</h3>
          <div className="field"><label htmlFor="subject">Subject</label>
            <select className="input" id="subject" value={subject} onChange={(e) => navigate(`/test-selection/${encodeURIComponent(e.target.value)}`)}>
              {SUBJECTS.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}
            </select>
          </div>
          <div className="field"><label htmlFor="chapter">Chapter / topic</label>
            <select className="input" id="chapter" value={chapter} onChange={(e) => setChapter(e.target.value)}><option>All topics</option></select>
          </div>
          <div className="field"><label htmlFor="difficulty">Difficulty</label>
            <select className="input" id="difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value)}>
              <option>Mixed</option><option>Easy</option><option>Medium</option><option>Hard</option>
            </select>
          </div>
          <div className="field"><label htmlFor="count">Number of questions</label><input className="input" id="count" type="number" value={TEST_SIZE} readOnly /></div>
          <div className="field"><label htmlFor="duration">Duration (minutes)</label><input className="input" id="duration" type="number" value={Math.round((TEST_SIZE * Q_SECONDS) / 60)} readOnly /></div>
        </section>

        <section className="card">
          <h3>Available tests — {subject}</h3>
          <div className="stack" style={{ marginTop: 14 }}>
            {[1, 2, 3].map((n) => {
              const completed = doneCount >= n;
              const isNext = doneCount + 1 === n;
              const premiumLocked = n >= 3 && !data.subscribed;
              const sequenceLocked = !completed && !isNext;
              const status = premiumLocked ? "Premium" : sequenceLocked ? "Complete the previous test first" : completed ? "✓ Completed" : "Available";
              return <TestRow key={n} number={n} status={status} locked={premiumLocked || sequenceLocked} onClick={() => startTest(n)} />;
            })}
          </div>
        </section>
      </div>
      {showPremium && <PremiumModal onCancel={() => setShowPremium(false)} />}
    </>
  );
}
