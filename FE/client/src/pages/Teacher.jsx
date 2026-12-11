import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Modal from "../components/Modal.jsx";
import { Loading, ErrorBox } from "../components/Loading.jsx";
import { api, messageOf } from "../services/api.js";
import { SUBJECTS } from "../utils/constants.js";

const blank = { id: null, cat: SUBJECTS[0].key, q: "", options: ["", "", "", ""], correct: 0, explain: "" };

export default function Teacher() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("");
  const [search, setSearch] = useState("");
  const [showArchived, setShowArchived] = useState(false);
  const [form, setForm] = useState(null);          // null = form closed, otherwise the question being added/edited
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);  // question awaiting delete confirmation
  const [reload, setReload] = useState(0);         // bump to refetch

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api.teacherList({ includeArchived: showArchived, limit: 200 })
      .then((d) => { if (!cancelled) { setQuestions(d.questions); setError(""); } })
      .catch((e) => { if (!cancelled) setError(messageOf(e)); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [showArchived, reload]);

  const shown = questions
    .filter((q) => !subjectFilter || q.cat === subjectFilter)
    .filter((q) => !search.trim() || q.q.toLowerCase().includes(search.trim().toLowerCase()));

  const setOption = (i, value) => setForm({ ...form, options: form.options.map((o, k) => (k === i ? value : o)) });

  const validate = () => {
    if (!form.q.trim()) return "Question text is required.";
    if (form.options.some((o) => !o.trim())) return "All four options are required.";
    if (new Set(form.options.map((o) => o.trim())).size !== 4) return "The four options must be different.";
    return "";
  };

  const save = async (e) => {
    e.preventDefault();
    const err = validate();
    setFormError(err);
    if (err) return;
    const payload = { cat: form.cat, q: form.q.trim(), options: form.options.map((o) => o.trim()), correct: Number(form.correct), explain: form.explain.trim() };
    setSaving(true);
    try {
      if (form.id) { await api.teacherUpdate(form.id, payload); toast.success("Question updated."); }
      else { await api.teacherCreate(payload); toast.success("Question added."); }
      setForm(null);
      setReload((n) => n + 1);
    } catch (e2) { setFormError(messageOf(e2)); toast.error(messageOf(e2)); }
    setSaving(false);
  };

  const confirmDelete = async () => {
    const q = toDelete;
    setToDelete(null);
    try {
      const res = await api.teacherRemove(q.id);
      if (res.archived) toast.info(res.message); else toast.success("Question deleted.");
      setReload((n) => n + 1);
    } catch (e) { toast.error(messageOf(e)); }
  };

  const restore = async (q) => {
    try { await api.teacherUpdate(q.id, { active: true }); toast.success("Question restored."); setReload((n) => n + 1); }
    catch (e) { toast.error(messageOf(e)); }
  };

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Teacher</span><h2 style={{ marginTop: 12 }}>Question management</h2><p className="small">Add, edit and remove the questions students are quizzed on.</p></div>
        <button className="btn" type="button" onClick={() => { setForm({ ...blank }); setFormError(""); }}>+ Add question</button>
      </div>

      {form && (
        <section className="card" style={{ marginBottom: 22 }}>
          <h3>{form.id ? `Edit question (${form.id})` : "New question"}</h3>
          <form onSubmit={save} noValidate>
            <div className="field"><label htmlFor="tcat">Subject</label>
              <select className="input" id="tcat" value={form.cat} onChange={(e) => setForm({ ...form, cat: e.target.value })}>
                {SUBJECTS.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}
              </select>
            </div>
            <div className="field"><label htmlFor="tq">Question</label>
              <textarea className="input" id="tq" rows="2" value={form.q} onChange={(e) => setForm({ ...form, q: e.target.value })} />
            </div>
            {form.options.map((o, i) => (
              <div className="field" key={i}>
                <label htmlFor={`topt${i}`}>Option {"ABCD"[i]}</label>
                <div className="row" style={{ gap: 10 }}>
                  <input className="input" id={`topt${i}`} value={o} onChange={(e) => setOption(i, e.target.value)} />
                  <label className="small muted" style={{ whiteSpace: "nowrap" }}>
                    <input type="radio" name="correct" checked={Number(form.correct) === i} onChange={() => setForm({ ...form, correct: i })} /> Correct
                  </label>
                </div>
              </div>
            ))}
            <div className="field"><label htmlFor="texp">Explanation</label>
              <textarea className="input" id="texp" rows="2" value={form.explain} onChange={(e) => setForm({ ...form, explain: e.target.value })} />
            </div>
            <p className={"field-error" + (formError ? " show" : "")}>{formError}</p>
            <div className="row" style={{ marginTop: 14 }}>
              <button className="btn btn-accent" type="submit" disabled={saving}>{saving ? "Saving…" : form.id ? "Save changes" : "Add question"}</button>
              <button className="btn btn-ghost" type="button" onClick={() => setForm(null)}>Cancel</button>
            </div>
          </form>
        </section>
      )}

      <div className="row" style={{ flexWrap: "wrap", marginBottom: 18 }}>
        <input className="input" type="search" placeholder="Search questions" style={{ width: 240 }} value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input" style={{ width: 160 }} value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
          <option value="">All subjects</option>
          {SUBJECTS.map((s) => <option key={s.key} value={s.key}>{s.name}</option>)}
        </select>
        <label className="small muted"><input type="checkbox" checked={showArchived} onChange={(e) => setShowArchived(e.target.checked)} /> Show archived</label>
        <span className="small muted" style={{ marginLeft: "auto" }}>{shown.length} of {questions.length} questions</span>
      </div>

      {loading ? <Loading /> : error ? <ErrorBox message={error} /> : (
        <div className="stack">
          {shown.map((q) => (
            <article className="card" key={q.id} style={q.active ? undefined : { opacity: 0.6 }}>
              <div className="row between small muted">
                <span>{q.cat} · {q.id}</span>
                <span className={"tag " + (q.active ? "" : "rose")}>{q.active ? "Active" : "Archived"}</span>
              </div>
              <h3 style={{ marginTop: 10, fontSize: 16 }}>{q.q}</h3>
              <div className="stack small" style={{ marginTop: 10 }}>
                {q.options.map((o, i) => (
                  <div key={i} className="option" style={{ cursor: "default", ...(i === q.correct ? { borderColor: "#2f9e6f" } : {}) }}>{"ABCD"[i]}. {o}{i === q.correct ? " ✓" : ""}</div>
                ))}
              </div>
              <div className="row" style={{ marginTop: 14 }}>
                <button className="btn btn-sm btn-ghost" type="button" onClick={() => { setForm({ id: q.id, cat: q.cat, q: q.q, options: [...q.options], correct: q.correct, explain: q.explain || "" }); setFormError(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                {q.active
                  ? <button className="btn btn-sm btn-ghost" type="button" onClick={() => setToDelete(q)}>Delete</button>
                  : <button className="btn btn-sm btn-ghost" type="button" onClick={() => restore(q)}>Restore</button>}
              </div>
            </article>
          ))}
          {!shown.length && <div className="card empty"><div className="icon-chip">🔍</div><b>No questions found</b><p className="small">Try another search or subject, or add a new question.</p></div>}
        </div>
      )}

      {toDelete && (
        <Modal title="Delete question?" onClose={() => setToDelete(null)} buttons={[
          { label: "Cancel", className: "btn btn-ghost", onClick: () => setToDelete(null) },
          { label: "Delete", className: "btn btn-accent", onClick: confirmDelete },
        ]}>
          “{toDelete.q}”<br /><br />If students have already attempted it, it will be archived instead of permanently deleted.
        </Modal>
      )}
    </>
  );
}
