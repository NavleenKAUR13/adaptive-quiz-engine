import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import QuizCard from "../components/QuizCard.jsx";
import heroImg from "../assets/images/quiz-card.png";
import { api } from "../services/api.js";
import { SUBJECTS } from "../utils/constants.js";
import { saveCareer } from "../utils/career.js";
import * as v from "../utils/validation.js";

export default function Home() {
  const [stats, setStats] = useState(null); // null until the API answers
  const [newsEmail, setNewsEmail] = useState("");

  useEffect(() => {
    api.publicStats().then(setStats).catch(() => {}); // landing page stays usable if the API is down
  }, []);

  const subscribe = (e) => {
    e.preventDefault();
    const err = v.email(newsEmail);
    if (err) return toast.error(err);
    toast.success("Thanks! You're on the list (newsletter is not connected to a mail service in this build).");
    setNewsEmail("");
  };

  const statItems = [
    { label: "Quizzes", value: stats ? stats.attempts : "—" },
    { label: "Participants", value: stats ? stats.users : "—" },
    { label: "Subjects", value: stats ? stats.subjects : SUBJECTS.length },
    { label: "Questions", value: stats ? stats.questions : "—" },
  ];

  return (
    <main>
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="reveal">
            <span className="pill">Practice · Test · Improve</span>
            <h1 style={{ marginTop: 16 }}>Curiosity is the seed of <span>learning</span> and <em>mastery</em></h1>
            <p>Create and join quizzes in seconds. Pick a subject, choose a test, answer at your own pace and review every question afterwards.</p>
            <div className="row" style={{ marginTop: 24 }}>
              <Link className="btn btn-accent" to="/signup">Get started free</Link>
              <Link className="btn btn-ghost" to="/subjects">Browse subjects</Link>
            </div>
          </div>
          <div className="hero-art reveal">
            <img src={heroImg} alt="Preview of a live Quizzy tournament question card" />
          </div>
        </div>
        <div className="wrap stats">
          {statItems.map((s) => (<div className="stat" key={s.label}><b>{s.value}</b><small>{s.label}</small></div>))}
        </div>
      </section>

      <section className="section wrap">
        <div className="center">
          <span className="pill">Start here</span>
          <h2 style={{ marginTop: 14 }}>Where would you like to start?</h2>
          <p>Four simple entry points into your practice routine.</p>
        </div>
        <div className="grid g4" style={{ marginTop: 28 }}>
          <Link className="card card-hover center" to="/subjects"><div className="icon-chip" style={{ margin: "0 auto" }}>📚</div><h3 style={{ marginTop: 12 }}>Subjects</h3><p className="small">Explore subject libraries</p></Link>
          <Link className="card card-hover center" to="/test-selection"><div className="icon-chip" style={{ margin: "0 auto", background: "var(--mint)" }}>🎯</div><h3 style={{ marginTop: 12 }}>Take a test</h3><p className="small">Timed or practice mode</p></Link>
          <Link className="card card-hover center" to="/result"><div className="icon-chip" style={{ margin: "0 auto", background: "var(--lemon)" }}>🧾</div><h3 style={{ marginTop: 12 }}>Review answers</h3><p className="small">Question-by-question</p></Link>
          <Link className="card card-hover center" to="/leaderboard"><div className="icon-chip" style={{ margin: "0 auto", background: "var(--accent-soft)" }}>🏅</div><h3 style={{ marginTop: 12 }}>Leaderboard</h3><p className="small">Compare with peers</p></Link>
        </div>
        <div className="grid g4" style={{ marginTop: 18 }}>
          <Link className="card card-hover center career-option" to="/career-selection" onClick={() => saveCareer("engineering")}><div className="icon-chip" style={{ margin: "0 auto", background: "var(--sky)" }}>🛠️</div><h3 style={{ marginTop: 12 }}>Engineering</h3><p className="small">Engineering entrance track</p></Link>
          <Link className="card card-hover center career-option" to="/career-selection" onClick={() => saveCareer("doctor")}><div className="icon-chip" style={{ margin: "0 auto", background: "var(--lemon)" }}>🩺</div><h3 style={{ marginTop: 12 }}>Doctor</h3><p className="small">Medical entrance track</p></Link>
        </div>
      </section>

      <section className="section wrap">
        <div className="row between" style={{ flexWrap: "wrap" }}>
          <div><span className="pill">Featured</span><h2 style={{ marginTop: 14 }}>Featured quiz collections</h2></div>
          <Link className="btn btn-ghost btn-sm" to="/subjects">View all</Link>
        </div>
        <div className="grid g3" style={{ marginTop: 24 }}>
          {SUBJECTS.map((s) => <QuizCard key={s.key} subject={s} />)}
        </div>
      </section>

      <section className="section wrap">
        <div className="center"><h2>Learning designed like a breeze</h2><p>Three steps from question set to insight.</p></div>
        <div className="grid g3" style={{ marginTop: 26 }}>
          <div className="card card-hover"><div className="icon-chip">①</div><h3 style={{ marginTop: 12 }}>Pick your subject</h3><p className="small">Choose a subject and a chapter to focus on.</p></div>
          <div className="card card-hover"><div className="icon-chip" style={{ background: "var(--mint)" }}>②</div><h3 style={{ marginTop: 12 }}>Attempt the test</h3><p className="small">Answer with a clean, distraction-free question view.</p></div>
          <div className="card card-hover"><div className="icon-chip" style={{ background: "var(--lemon)" }}>③</div><h3 style={{ marginTop: 12 }}>Review and improve</h3><p className="small">See explanations and track what to revisit.</p></div>
        </div>
      </section>

      <section className="section wrap">
        <div className="card newsletter-card" style={{ padding: 34, background: "linear-gradient(140deg,#f6f1ff,#fff4f1)" }}>
          <div className="row between" style={{ flexWrap: "wrap", gap: 18 }}>
            <div style={{ maxWidth: 460 }}><h2>Stay inspired &amp; updated</h2><p>Get new question sets and test announcements in your inbox.</p></div>
            <form className="row" style={{ gap: 10, flexWrap: "wrap" }} onSubmit={subscribe}>
              <input className="input" type="email" placeholder="you@example.com" style={{ width: 260 }} value={newsEmail} onChange={(e) => setNewsEmail(e.target.value)} />
              <button className="btn btn-accent" type="submit">Subscribe</button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}
