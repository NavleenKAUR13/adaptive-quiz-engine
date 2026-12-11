// Question text + the 4 options, rendered with map(). Used by the quiz page.
// props: question {id,cat,q,options}, answer (null or {chosen, correct, correctIndex}), live, onSelect(k)
const KEYS = ["A", "B", "C", "D"];

export default function QuestionCard({ question, answer, live, onSelect }) {
  return (
    <>
      <h3 style={{ fontSize: 22, lineHeight: 1.35 }}>{question.q}</h3>
      <div className="stack" style={{ marginTop: 22 }}>
        {question.options.map((opt, k) => {
          let cls = "option";
          if (answer) {
            if (k === answer.correctIndex) cls += " correct";
            if (k === answer.chosen && answer.chosen !== answer.correctIndex) cls += " incorrect";
            if (k === answer.chosen) cls += " selected";
          }
          return (
            <button key={k} type="button" className={cls} disabled={!!answer || !live} onClick={() => onSelect(k)}>
              <span className="key">{KEYS[k]}</span> {opt}
            </button>
          );
        })}
      </div>
    </>
  );
}
