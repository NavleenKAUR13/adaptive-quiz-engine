import { Link } from "react-router-dom";

// One row in "Recent attempts" / "Attempt history". props: attempt
export default function AttemptRow({ attempt }) {
  const pct = attempt.total ? Math.round((attempt.score / attempt.total) * 100) : 0;
  return (
    <Link className="option" to={`/result/${attempt.id}`} style={{ display: "flex", justifyContent: "space-between", textDecoration: "none" }}>
      <span>{attempt.subject} · Test {attempt.testNumber}</span><b>{pct}%</b>
    </Link>
  );
}
