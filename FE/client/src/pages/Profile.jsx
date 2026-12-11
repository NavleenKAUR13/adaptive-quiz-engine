import { useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import AttemptRow from "../components/AttemptRow.jsx";
import Modal from "../components/Modal.jsx";
import { Empty } from "../components/Loading.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import useUserData from "../hooks/useUserData.js";
import useLocalStorage from "../hooks/useLocalStorage.js";
import { api, messageOf } from "../services/api.js";
import { ACHIEVEMENTS } from "../utils/constants.js";
import { overallStats } from "../utils/stats.js";

export default function Profile() {
  const { user, updateUser, logout } = useAuth();
  const navigate = useNavigate();
  const { data, loading } = useUserData();
  const nameRef = useRef(null);
  const [name, setName] = useState(user.name);
  const [nameError, setNameError] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirmOut, setConfirmOut] = useState(false);
  // these fields have no column in the backend, so they are kept in this browser only
  const [level, setLevel] = useLocalStorage(`quizzy_level_${user.id}`, "");
  const [bio, setBio] = useLocalStorage(`quizzy_bio_${user.id}`, "");
  const [prefs, setPrefs] = useLocalStorage(`quizzy_prefs_${user.id}`, { email: false, board: true, timed: false });

  const save = async () => {
    const trimmed = name.trim();
    if (!trimmed) { setNameError("Name cannot be empty."); return toast.error("Name cannot be empty."); }
    setNameError("");
    setSaving(true);
    try {
      const res = await api.updateName(trimmed); // PATCH /api/auth/me (saved in MongoDB)
      updateUser(res.user);
      toast.success("Profile updated.");
    } catch (e) { toast.error(messageOf(e)); }
    setSaving(false);
  };

  const stats = data ? overallStats(data) : null;
  const unlocked = new Set(data ? data.achievements : []);
  const history = data ? [...data.history].reverse().slice(0, 8) : [];

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Account</span><h2 style={{ marginTop: 12 }}>Profile</h2><p className="small">Account details load here after sign in.</p></div>
        <button className="btn btn-ghost" type="button" onClick={() => setConfirmOut(true)}>Sign out</button>
      </div>

      <section className="card">
        <div className="row" style={{ gap: 18, flexWrap: "wrap" }}>
          <span className="avatar" style={{ width: 68, height: 68, fontSize: 22 }}>{user.name[0]?.toUpperCase() || "?"}</span>
          <div><h3>{user.name}</h3><p className="small">{user.email}{user.role === "teacher" ? " · Teacher" : ""}</p></div>
          <button className="btn btn-sm" type="button" style={{ marginLeft: "auto" }} onClick={() => nameRef.current && nameRef.current.focus()}>Edit profile</button>
        </div>
      </section>

      <div className="grid g2" style={{ marginTop: 22 }}>
        <section className="card">
          <h3>Account details</h3>
          <div className={"field" + (nameError ? " has-error" : "")}><label htmlFor="pname">Full name</label>
            <input ref={nameRef} className="input" id="pname" type="text" placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} />
            <p className={"field-error" + (nameError ? " show" : "")}>{nameError}</p>
          </div>
          <div className="field"><label htmlFor="pemail">Email address</label><input className="input" id="pemail" type="email" value={user.email} disabled /></div>
          <div className="field"><label htmlFor="plevel">Study level</label>
            <select className="input" id="plevel" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="">Select level</option><option>School</option><option>Undergraduate</option><option>Postgraduate</option><option>Professional</option>
            </select>
          </div>
          <div className="field"><label htmlFor="pbio">About</label><textarea className="input" id="pbio" rows="3" placeholder="A short line about your goals" value={bio} onChange={(e) => setBio(e.target.value)} /></div>
          <button className="btn" type="button" style={{ marginTop: 16 }} onClick={save} disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
        </section>

        <div className="stack">
          <section className="card">
            <h3>Your numbers</h3>
            <div className="grid g2" style={{ marginTop: 14 }}>
              <div className="card"><small className="muted">Tests</small><h2 style={{ marginTop: 6 }}>{stats ? stats.attempts : "—"}</h2></div>
              <div className="card"><small className="muted">Accuracy</small><h2 style={{ marginTop: 6 }}>{stats && stats.attempts ? `${stats.accuracy}%` : "—"}</h2></div>
            </div>
          </section>

          <section className="card">
            <h3>Attempt history</h3>
            {loading ? <p className="small">Loading…</p> : history.length ? (
              <div className="stack" style={{ marginTop: 14 }}>{history.map((a) => <AttemptRow key={a.id} attempt={a} />)}</div>
            ) : (
              <Empty icon="📄" title="No history yet" text="Completed attempts will be listed here.">
                <Link className="btn btn-sm btn-ghost" to="/subjects" style={{ marginTop: 12 }}>Take a test</Link>
              </Empty>
            )}
          </section>

          <section className="card">
            <h3>Preferences</h3>
            <div className="stack small" style={{ marginTop: 12 }}>
              <label className="row between"><span>Email notifications</span><input type="checkbox" checked={prefs.email} onChange={(e) => setPrefs({ ...prefs, email: e.target.checked })} /></label>
              <label className="row between"><span>Show me on leaderboard</span><input type="checkbox" checked={prefs.board} onChange={(e) => setPrefs({ ...prefs, board: e.target.checked })} /></label>
              <label className="row between"><span>Timed mode by default</span><input type="checkbox" checked={prefs.timed} onChange={(e) => setPrefs({ ...prefs, timed: e.target.checked })} /></label>
            </div>
          </section>
        </div>
      </div>

      {data && (
        <section className="card" style={{ marginTop: 22 }}>
          <div className="row between small muted"><span>XP</span><b>{data.xp || 0}</b></div>
          <div className="row between small muted" style={{ marginTop: 8 }}><span>Current streak</span><b>{data.streak.current || 0} 🔥</b></div>
          <h3 style={{ marginTop: 16 }}>Achievements</h3>
          <div className="row" style={{ flexWrap: "wrap", gap: 10, marginTop: 12 }}>
            {ACHIEVEMENTS.map((a) => <span key={a.id} className="tag" style={unlocked.has(a.id) ? undefined : { opacity: 0.4 }}>{a.icon} {a.label}</span>)}
          </div>
        </section>
      )}

      {confirmOut && (
        <Modal title="Sign out?" onClose={() => setConfirmOut(false)} buttons={[
          { label: "Cancel", className: "btn btn-ghost", onClick: () => setConfirmOut(false) },
          { label: "Sign out", className: "btn btn-accent", onClick: () => { logout(); toast.info("You have been signed out."); navigate("/login"); } },
        ]}>You will be signed out of Quizzy on this device.</Modal>
      )}
    </>
  );
}
