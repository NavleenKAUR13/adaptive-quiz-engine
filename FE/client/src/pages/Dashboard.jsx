import { Link } from "react-router-dom";
import DashboardStats from "../components/DashboardStats.jsx";
import ProgressCard from "../components/ProgressCard.jsx";
import AttemptRow from "../components/AttemptRow.jsx";
import { Loading, ErrorBox, Empty } from "../components/Loading.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import useUserData from "../hooks/useUserData.js";
import { SUBJECTS, ACHIEVEMENTS } from "../utils/constants.js";
import { overallStats, dueQuestions, subjectAccuracy } from "../utils/stats.js";

export default function Dashboard() {
  const { user } = useAuth();
  const { data, loading, error } = useUserData();

  const head = (
    <div className="page-head">
      <div><span className="pill">Overview</span><h2 style={{ marginTop: 12 }}>Dashboard</h2><p className="small">Welcome back, {user.name}.</p></div>
      <Link className="btn" to="/test-selection">Start a test</Link>
    </div>
  );
  if (loading) return <>{head}<Loading /></>;
  if (error || !data) return <>{head}<ErrorBox message={error || "Could not load your data."} /></>;

  const stats = overallStats(data);
  const due = dueQuestions(data);
  const recent = [...data.history].reverse().slice(0, 5);
  const unlocked = new Set(data.achievements || []);

  const recs = [];
  if (due.length) recs.push(`🧠 Review ${due.length} due question${due.length === 1 ? "" : "s"}`);
  SUBJECTS.forEach((s) => {
    const attempted = new Set(data.history.filter((a) => a.subject === s.key).map((a) => a.testNumber));
    if (!attempted.has(2) && attempted.has(1)) recs.push(`📚 Continue ${s.name} — Test 2`);
    if (!attempted.has(1)) recs.push(`⚡ Start ${s.name} — Test 1`);
  });
  if (!recs.length) recs.push("🏆 Great job — try a Test 3 (Premium) for a bigger challenge");

  return (
    <>
      {head}
      <DashboardStats stats={stats} />

      <div className="grid g2" style={{ marginTop: 22 }}>
        <section className="card">
          <div className="row between"><h3>Recent attempts</h3><Link className="small link" to="/result">All results</Link></div>
          {recent.length ? (
            <div className="stack" style={{ marginTop: 14 }}>{recent.map((a) => <AttemptRow key={a.id} attempt={a} />)}</div>
          ) : (
            <Empty icon="🗂️" title="No attempts yet" text="Finished tests will be listed here.">
              <Link className="btn btn-sm btn-ghost" to="/test-selection" style={{ marginTop: 12 }}>Choose a test</Link>
            </Empty>
          )}
        </section>

        <section className="card">
          <h3>🧠 Review Due</h3>
          {due.length ? (
            <>
              <div className="row between" style={{ marginTop: 14, alignItems: "center" }}>
                <p className="small" style={{ margin: 0 }}>{due.length} question{due.length === 1 ? "" : "s"} are ready for review — they'll be prioritized the next time you take a test in that subject.</p>
              </div>
              <Link className="btn btn-accent btn-block" to="/subjects" style={{ marginTop: 12 }}>Go to Subjects</Link>
            </>
          ) : (
            <Empty icon="✅" bg="var(--mint)" title="All caught up" text="No questions are due for review right now." />
          )}
        </section>
      </div>

      <section className="card" style={{ marginTop: 22 }}>
        <div className="row between"><h3>Progress by subject</h3><Link className="small link" to="/subjects">Manage subjects</Link></div>
        <div className="stack" style={{ marginTop: 16 }}>
          {SUBJECTS.map((s) => <ProgressCard key={s.key} label={s.name} percent={subjectAccuracy(data, s.key)} />)}
        </div>
      </section>

      <section className="grid g2" style={{ marginTop: 22 }}>
        <section className="card">
          <h3>Question mastery</h3>
          <div className="stack small" style={{ marginTop: 14 }}>
            <div className="row between"><span>🟢 Mastered</span><b>{stats.mastered}</b></div>
            <div className="row between"><span>🟡 Learning</span><b>{stats.learning}</b></div>
            <div className="row between"><span>🔴 Needs review</span><b>{stats.needsReview}</b></div>
          </div>
        </section>
        <section className="card">
          <h3>Recommended for you</h3>
          <div className="stack small" style={{ marginTop: 14 }}>
            {recs.slice(0, 4).map((r) => <div className="option" style={{ cursor: "default" }} key={r}>{r}</div>)}
          </div>
        </section>
      </section>

      <section className="card" style={{ marginTop: 22 }}>
        <h3>🏆 Achievements</h3>
        <div className="row" style={{ flexWrap: "wrap", gap: 10, marginTop: 14 }}>
          {ACHIEVEMENTS.map((a) => (
            <span key={a.id} className={"tag" + (unlocked.has(a.id) ? "" : " muted")} style={unlocked.has(a.id) ? undefined : { opacity: 0.45 }}>{a.icon} {a.label}</span>
          ))}
        </div>
      </section>
    </>
  );
}
