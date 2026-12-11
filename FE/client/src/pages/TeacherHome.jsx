import { Link } from "react-router-dom";
import { SUBJECTS } from "../utils/constants.js";

const OPTIONS = [
  { to: "/teacher/subjects?action=add", icon: "➕", title: "Add Subject", desc: "Create a new subject for students." },
  { to: "/teacher/subjects", icon: "✏️", title: "Update Subject", desc: "Edit a subject's name, icon or description." },
  { to: "/teacher/subjects", icon: "🗑️", title: "Delete Subject", desc: "Remove a subject (archived if students attempted it)." },
  { to: "/teacher/questions", icon: "❓", title: "Add Questions", desc: "Add questions to any existing subject." },
  { to: "/teacher/questions", icon: "📝", title: "Update Questions", desc: "Edit questions, options, correct answers and explanations." },
  { to: "/teacher/questions", icon: "🧹", title: "Delete Questions", desc: "Delete questions you no longer need." },
];

export default function TeacherHome() {
  return (
    <>
      <div className="page-head">
        <div><span className="pill">Teacher</span><h2 style={{ marginTop: 12 }}>Teacher Dashboard</h2>
          <p className="small">Manage what students learn. Every change is saved to the database and appears on the student side right away.</p></div>
        <span className="small muted">{SUBJECTS.length} active subjects</span>
      </div>
      <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
        {OPTIONS.map((o) => (
          <Link key={o.title} className="card card-hover" to={o.to}>
            <div className="icon-chip">{o.icon}</div>
            <h3 style={{ marginTop: 12 }}>{o.title}</h3>
            <p className="small">{o.desc}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
