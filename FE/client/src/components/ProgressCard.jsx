// A label + percentage + progress bar row. props: label, percent
export default function ProgressCard({ label, percent }) {
  return (
    <div>
      <div className="row between small muted"><span>{label}</span><span>{percent}%</span></div>
      <div className="progress" style={{ marginTop: 8 }}><i style={{ width: `${percent}%` }} /></div>
    </div>
  );
}
