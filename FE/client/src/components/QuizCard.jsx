import { Link } from "react-router-dom";

// Featured quiz card on the home page. props: subject
export default function QuizCard({ subject }) {
  return (
    <article className="card card-hover">
      <div className="icon-chip">{subject.icon}</div>
      <b>{subject.name}</b>
      <p className="small">{subject.desc}</p>
      <Link className="btn btn-sm btn-ghost" style={{ marginTop: 14 }} to={`/test-selection/${encodeURIComponent(subject.key)}`}>Start test</Link>
    </article>
  );
}
