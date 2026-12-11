// One question in the result review. props: index, question (snapshot), answer
export default function ReviewCard({ index, question, answer }) {
  const yourAns = answer.chosen === null ? "No answer (time out)" : question.options[answer.chosen];
  return (
    <article className="card">
      <div className="row between small muted">
        <span>Question {index + 1} · {question.cat}</span>
        <span className={"tag " + (answer.correct ? "" : "rose")}>{answer.correct ? "Correct" : "Incorrect"}</span>
      </div>
      <h3 style={{ marginTop: 10, fontSize: 16 }}>{question.q}</h3>
      <div className="stack" style={{ marginTop: 12 }}>
        <div className="option" style={{ cursor: "default", ...(answer.correct ? {} : { borderColor: "var(--accent)" }) }}>Your answer: {yourAns}</div>
        {!answer.correct && <div className="option" style={{ cursor: "default", borderColor: "#2f9e6f" }}>Correct answer: {question.options[question.correct]}</div>}
      </div>
      <p className="small" style={{ marginTop: 10 }}><b>Why:</b> {question.explain}</p>
    </article>
  );
}
