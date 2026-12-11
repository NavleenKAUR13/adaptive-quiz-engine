import { Link } from "react-router-dom";

export default function About() {
  return (
    <>
      <div className="page-head">
        <div><span className="pill">About</span><h2 style={{ marginTop: 12 }}>Why Quizzy exists</h2><p className="small">A quiz that remembers what tripped you up — and brings it back.</p></div>
      </div>

      <section className="card">
        <h3>Our mission</h3>
        <p className="small" style={{ marginTop: 10, lineHeight: 1.7 }}>Most quiz apps treat every question the same way, every time. Quizzy doesn't. Every subject is built around the SM-2 spaced-repetition algorithm — the same scheduling idea behind tools like Anki — so a question you get wrong shows up again soon, and a question you've clearly mastered gets out of your way for longer. The goal isn't more questions; it's the right question at the right time.</p>
      </section>

      <section className="grid g2" style={{ marginTop: 22 }}>
        <section className="card">
          <h3>How the adaptive engine works</h3>
          <div className="stack small" style={{ marginTop: 14 }}>
            <div className="option" style={{ cursor: "default" }}>Each test pulls 6 questions per subject.</div>
            <div className="option" style={{ cursor: "default" }}>Anything overdue for review comes first.</div>
            <div className="option" style={{ cursor: "default" }}>Wrong answers reset their schedule — they resurface in your very next attempt on that subject.</div>
            <div className="option" style={{ cursor: "default" }}>Correct, fast answers push a question further into the future.</div>
          </div>
        </section>
        <section className="card">
          <h3>What that means for you</h3>
          <p className="small" style={{ marginTop: 10, lineHeight: 1.7 }}>You stop wasting time re-answering things you already know, and stop losing track of the things you don't. Test 1 and Test 2 are free for every subject; Test 3 unlocks with Premium for a deeper, more advanced pass at the same subject.</p>
        </section>
      </section>

      <section className="card" style={{ marginTop: 22 }}>
        <h3>Built for focused, self-paced learners</h3>
        <p className="small" style={{ marginTop: 10, lineHeight: 1.7 }}>Quizzy started as a small HTML/CSS/JavaScript question bank and grew into a subject-wise adaptive platform with dashboards, streaks, achievements and a leaderboard — while keeping the same core scheduling logic from day one. Your progress lives in your account and stays with you between sessions.</p>
        <Link className="btn btn-accent" to="/subjects" style={{ marginTop: 16 }}>Start learning →</Link>
      </section>
    </>
  );
}
