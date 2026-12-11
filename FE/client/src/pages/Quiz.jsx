import { useEffect, useRef, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import QuestionCard from "../components/QuestionCard.jsx";
import Modal from "../components/Modal.jsx";
import PremiumModal from "../components/PremiumModal.jsx";
import Brand from "../components/Brand.jsx";
import { api, messageOf } from "../services/api.js";
import { SUBJECTS, Q_SECONDS, ACHIEVEMENTS } from "../utils/constants.js";
import { fmtTime } from "../utils/format.js";

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

export default function Quiz() {
  const { subject } = useParams();
  const [searchParams] = useSearchParams();
  const testNumber = Number(searchParams.get("test") || 1);
  const navigate = useNavigate();
  const backToTests = () => navigate(`/test-selection/${encodeURIComponent(subject)}`);

  // ---- state ----
  const [loading, setLoading] = useState(true);
  const [questions, setQuestions] = useState([]);   // [{id, cat, q, options}] — no correct answer yet
  const [sessionId, setSessionId] = useState(null);
  const [answers, setAnswers] = useState([]);       // null until locked, then {chosen, correct, correctIndex, timeSec}
  const [index, setIndex] = useState(0);            // the live question
  const [viewIndex, setViewIndex] = useState(0);    // the question currently on screen
  const [remaining, setRemaining] = useState(Q_SECONDS); // per-question countdown
  const [totalSec, setTotalSec] = useState(0);      // total timer (counts up)
  const [submitting, setSubmitting] = useState(false);
  const [showPremium, setShowPremium] = useState(false);
  const [showExit, setShowExit] = useState(false);

  const startedAt = useRef(Date.now());
  const qStart = useRef(Date.now());
  const lockingRef = useRef(false);
  const lockRef = useRef(null); // always points to the latest lockAnswer (used by the timer)

  // ---- load questions from the backend (it picks them with SM-2: due -> fresh -> rest) ----
  useEffect(() => {
    if (!SUBJECTS.some((s) => s.key === subject)) { navigate("/subjects", { replace: true }); return; }
    let cancelled = false;
    api.getDue(subject, testNumber)
      .then((due) => {
        if (cancelled) return;
        if (!due.questions.length || !due.sessionId) { toast.info("No questions are available for this subject yet."); backToTests(); return; }
        setQuestions(due.questions);
        setSessionId(due.sessionId);
        setAnswers(due.questions.map(() => null));
        startedAt.current = Date.now();
        setLoading(false);
      })
      .catch((e) => {
        if (cancelled) return;
        if (e.code === "PREMIUM_REQUIRED") { setShowPremium(true); return; }
        toast.error(messageOf(e));
        setTimeout(backToTests, 1800);
      });
    return () => { cancelled = true; };
  }, [subject, testNumber]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- total timer (counts up, cleaned up on unmount) ----
  useEffect(() => {
    if (loading || submitting) return undefined;
    const id = setInterval(() => setTotalSec(Math.floor((Date.now() - startedAt.current) / 1000)), 500);
    return () => clearInterval(id);
  }, [loading, submitting]);

  // ---- 30-second countdown for the live question; locks the answer as "no answer" at 0 ----
  const liveAnswered = answers[index] != null;
  useEffect(() => {
    if (loading || liveAnswered || submitting) return undefined;
    qStart.current = Date.now();
    setRemaining(Q_SECONDS);
    const id = setInterval(() => {
      const rem = Math.max(0, Q_SECONDS - Math.floor((Date.now() - qStart.current) / 1000));
      setRemaining(rem);
      if (rem <= 0) { clearInterval(id); lockRef.current(null); }
    }, 250);
    return () => clearInterval(id);
  }, [loading, index, liveAnswered, submitting]);

  // ---- lock + reveal: POST /api/questions/answer ----
  async function lockAnswer(chosen) {
    if (lockingRef.current || answers[index] != null) return;
    lockingRef.current = true;
    const q = questions[index];
    const timeSec = Math.min(Q_SECONDS, Math.round((Date.now() - qStart.current) / 1000));
    let reveal = null;
    for (let attempt = 0; attempt < 3 && !reveal; attempt++) {
      try {
        reveal = await api.answer({ sessionId, questionId: q.id, chosen, timeSec });
      } catch (e) {
        if (e.code !== "NETWORK") { toast.error(messageOf(e)); break; }
        await sleep(800);
      }
    }
    lockingRef.current = false;
    if (!reveal) { toast.error("Couldn't save your answer. Please check your connection and pick an answer again."); return; }
    setAnswers((prev) => prev.map((a, i) => (i === index ? { chosen: reveal.chosen, correct: reveal.isCorrect, correctIndex: reveal.correct, timeSec } : a)));
  }
  lockRef.current = lockAnswer;

  // ---- submit: POST /api/attempts (server grades it and runs SM-2) ----
  async function submitTest() {
    if (submitting) return;
    setSubmitting(true);
    try {
      const res = await api.submitAttempt({
        sessionId, subject, testNumber,
        totalTimeSec: Math.round((Date.now() - startedAt.current) / 1000),
        answers: questions.map((q, i) => ({ questionId: q.id, chosen: answers[i].chosen, timeSec: answers[i].timeSec })),
      });
      (res.stats.newlyUnlocked || []).forEach((id) => {
        const a = ACHIEVEMENTS.find((x) => x.id === id);
        if (a) toast.success(`Achievement unlocked: ${a.icon} ${a.label}`);
      });
      toast.success("✓ Test submitted successfully.");
      navigate(`/result/${res.attempt.id}`);
    } catch (e) {
      toast.error(messageOf(e));
      setSubmitting(false); // allow a retry
    }
  }

  const N = questions.length;
  const onNext = () => {
    if (viewIndex !== index) { setViewIndex(index); return; } // was reviewing a past question
    if (answers[index] == null) { toast.warning("Please select an answer first."); return; }
    if (index < N - 1) { setIndex(index + 1); setViewIndex(index + 1); } else submitTest();
  };
  const onSelect = (k) => { if (viewIndex === index && answers[index] == null) lockAnswer(k); };

  const q = questions[viewIndex];
  const viewAnswer = answers[viewIndex];
  const answered = answers.filter((a) => a !== null).length;
  const correctCount = answers.filter((a) => a && a.correct).length;

  return (
    <>
      <header className="nav">
        <div className="wrap nav-inner">
          <Brand />
          <span className="tag sky" style={{ marginLeft: "auto" }}>⏱ Total {fmtTime(totalSec)}</span>
          <span className={"tag " + (remaining <= 10 ? "rose" : "lemon")} style={{ marginLeft: 8 }}>● {remaining}s</span>
          <button type="button" className="btn btn-ghost btn-sm" onClick={() => setShowExit(true)}>Exit</button>
        </div>
      </header>

      <main className="wrap section">
        {loading || !q ? (
          <section className="card reveal"><h3 style={{ fontSize: 22 }}>{showPremium ? "Premium test" : "Loading questions…"}</h3><div style={{ marginTop: 16 }}><div className="skeleton skel-80"></div><div className="skeleton skel-60"></div></div></section>
        ) : (
          <div className="grid" style={{ gridTemplateColumns: "1.6fr 0.8fr", gap: 22 }} id="quiz-layout">
            <section className="card reveal">
              <div className="row between small muted">
                <span>Question <b>{viewIndex + 1}</b> of <b>{N}</b></span>
                <span className="tag lemon">{q.cat}</span>
              </div>
              <div className="progress" style={{ margin: "12px 0 22px" }}><i style={{ width: `${Math.round((index / N) * 100)}%` }} /></div>

              <QuestionCard question={q} answer={viewAnswer} live={viewIndex === index} onSelect={onSelect} />

              <div className="row between" style={{ marginTop: 26 }}>
                <button className="btn btn-ghost" type="button" disabled={viewIndex === 0} onClick={() => setViewIndex(viewIndex - 1)}>← Previous</button>
                <button className="btn" type="button" disabled={submitting || (viewIndex === index && answers[index] == null)} onClick={onNext}>
                  {submitting ? "Submitting…" : viewIndex === N - 1 && viewIndex === index ? "Submit Test →" : "Next Question →"}
                </button>
              </div>
            </section>

            <aside className="stack">
              <div className="card">
                <h3>Question palette</h3>
                <div className="qdots" style={{ marginTop: 14 }}>
                  {questions.map((_, i) => {
                    const a = answers[i];
                    const style = { cursor: i <= index ? "pointer" : "default" };
                    if (i === viewIndex) Object.assign(style, { outline: "2px solid var(--primary)", outlineOffset: 2 });
                    if (a) Object.assign(style, a.correct ? { background: "var(--mint)", color: "var(--correct-text)" } : { background: "var(--accent-soft)", color: "var(--incorrect-text)" });
                    else if (i === index) style.background = "var(--sky)";
                    return <span key={i} style={style} onClick={() => { if (i <= index) setViewIndex(i); }}>{i + 1}</span>;
                  })}
                </div>
                <p className="small" style={{ marginTop: 12 }}>Click an answered number to review it.</p>
              </div>
              <div className="card">
                <h3>This attempt</h3>
                <div className="stack small muted" style={{ marginTop: 12 }}>
                  <div className="row between"><span>Answered</span><b>{answered}</b></div>
                  <div className="row between"><span>Correct so far</span><b>{correctCount}</b></div>
                  <div className="row between"><span>Remaining</span><b>{N - answered}</b></div>
                </div>
              </div>
            </aside>
          </div>
        )}
      </main>

      {showPremium && <PremiumModal onCancel={backToTests} />}
      {showExit && (
        <Modal title="Leave test?" onClose={() => setShowExit(false)}
          buttons={[
            { label: "Cancel", className: "btn btn-ghost", onClick: () => setShowExit(false) },
            { label: "Leave", className: "btn btn-accent", onClick: backToTests },
          ]}>
          Your progress in this attempt will be lost. Are you sure you want to leave?
        </Modal>
      )}
    </>
  );
}
