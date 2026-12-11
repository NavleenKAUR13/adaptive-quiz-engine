import { Link } from "react-router-dom";
import { CHIP_BG } from "../utils/constants.js";

// props: subject {key,name,icon,desc}, questionCount (number | undefined while loading), colorIndex
export default function SubjectCard({ subject, questionCount, colorIndex = 0 }) {
  return (
    <Link className="card card-hover" to={`/test-selection/${encodeURIComponent(subject.key)}`}>
      <div className="icon-chip" style={{ background: CHIP_BG[colorIndex % CHIP_BG.length] }}>{subject.icon}</div>
      <h3 style={{ marginTop: 12 }}>{subject.name}</h3>
      <p className="small">{subject.desc}</p>
      <div className="row between small muted" style={{ marginTop: 14 }}>
        <span>3 tests</span>
        <span>{questionCount === undefined ? "…" : questionCount} questions</span>
      </div>
    </Link>
  );
}
