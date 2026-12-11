// The four stat cards on the dashboard. props: stats {attempts, questionsAnswered, accuracy, subjectsActive}
export default function DashboardStats({ stats }) {
  const items = [
    { label: "Tests attempted", value: stats.attempts },
    { label: "Questions answered", value: stats.questionsAnswered },
    { label: "Average score", value: stats.attempts ? `${stats.accuracy}%` : "—" },
    { label: "Subjects active", value: stats.subjectsActive },
  ];
  return (
    <div className="grid g4">
      {items.map((it) => (
        <div className="card" key={it.label}><small className="muted">{it.label}</small><h2 style={{ marginTop: 6 }}>{it.value}</h2></div>
      ))}
    </div>
  );
}
