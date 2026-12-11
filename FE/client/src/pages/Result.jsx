import { Link, useParams } from "react-router-dom";
import ReviewCard from "../components/ReviewCard.jsx";
import ProgressCard from "../components/ProgressCard.jsx";
import { Loading, ErrorBox, Empty } from "../components/Loading.jsx";
import useUserData from "../hooks/useUserData.js";
import { SUBJECTS } from "../utils/constants.js";
import { subjectAccuracy } from "../utils/stats.js";
import { fmtTime, remarkFor } from "../utils/format.js";

export default function Result() {
  const { attemptId } = useParams(); // /result/:attemptId  (without it we show the latest attempt)
  const { data, loading, error } = useUserData();

  if (loading) return <Loading />;
  if (error || !data) return <ErrorBox message={error || "Could not load your results."} />;

  const attempt = attemptId ? data.history.find((a) => a.id === attemptId) : data.history[data.history.length - 1];

  if (!attempt) {
    return (
      <>
        <div className="page-head"><div><span className="pill">Attempt summary</span><h2 style={{ marginTop: 12 }}>Result &amp; review</h2><p className="small">{attemptId ? "That attempt was not found." : "No attempts yet."}</p></div></div>
        <div className="card empty" style={{ marginTop: 18 }}>
          <div className="icon-chip">🧾</div><b>No tests completed yet</b><p className="small">Start your first test to see your results here.</p>
          <Link className="btn btn-sm" to="/subjects" style={{ marginTop: 12 }}>Choose a subject</Link>
        </div>
      </>
    );
  }

  const { score, total, timeSec } = attempt;
  const pct = Math.round((score / total) * 100);
  const r = remarkFor(pct);
  const avgSec = Math.round(timeSec / total);
  const missed = total - score;
  const summary = [
    { label: "Score", value: `${pct}%` },
    { label: "Correct", value: score },
    { label: "Incorrect", value: total - score },
    { label: "Time taken", value: fmtTime(timeSec) },
  ];

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Attempt summary</span><h2 style={{ marginTop: 12 }}>Result &amp; review</h2>
          <p className="small">{attempt.subject} · Test {attempt.testNumber} — {r.title} {r.sub}</p></div>
        <div className="row"><Link className="btn btn-ghost" to={`/test-selection/${encodeURIComponent(attempt.subject)}`}>Retake</Link><Link className="btn" to="/leaderboard">View leaderboard</Link></div>
      </div>

      <div className="grid g4">
        {summary.map((s) => <div className="card" key={s.label}><small className="muted">{s.label}</small><h2 style={{ marginTop: 6 }}>{s.value}</h2></div>)}
      </div>

      <div className="grid g2" style={{ marginTop: 22 }}>
        <section className="card">
          <h3>Accuracy breakdown</h3>
          <div className="stack" style={{ marginTop: 16 }}>
            {SUBJECTS.map((s) => <ProgressCard key={s.key} label={s.name} percent={subjectAccuracy(data, s.key)} />)}
          </div>
        </section>
        <section className="card">
          <h3>What happens next</h3>
          <p className="small" style={{ marginTop: 10 }}>
            You answered <b>{score} of {total}</b> questions correctly ({pct}%), averaging <b>{avgSec}s</b> per question.{" "}
            {missed > 0
              ? `The ${missed} question${missed > 1 ? "s" : ""} you missed ${missed > 1 ? "have" : "has"} been scheduled to reappear in your next attempt on this subject.`
              : "Every question in this attempt is now on a longer review schedule."}
          </p>
          <Link className="btn btn-sm btn-ghost" to={`/test-selection/${encodeURIComponent(attempt.subject)}`} style={{ marginTop: 14 }}>Back to Test Selection →</Link>
        </section>
      </div>

      <section className="card" style={{ marginTop: 22 }}>
        <div className="row between"><h3>Question-by-question review</h3><div className="row"><span className="tag">Correct</span><span className="tag rose">Incorrect</span></div></div>
        <div className="stack" style={{ marginTop: 16 }}>
          {attempt.questions.map((q, i) => <ReviewCard key={q.id} index={i} question={q} answer={attempt.answers[i]} />)}
        </div>
      </section>
    </>
  );
}
