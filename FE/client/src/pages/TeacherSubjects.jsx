import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import Modal from "../components/Modal.jsx";
import { Loading, ErrorBox } from "../components/Loading.jsx";
import { api, messageOf } from "../services/api.js";
import { refreshSubjects } from "../utils/subjectsStore.js";

const blank = { key: null, name: "", icon: "📘", desc: "", chip: "sky" };

export default function TeacherSubjects() {
  const [params, setParams] = useSearchParams();
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [form, setForm] = useState(params.get("action") === "add" ? { ...blank } : null);
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    api.teacherSubjects().then((d) => setSubjects(d.subjects)).catch((e) => setError(messageOf(e))).finally(() => setLoading(false));
  }, []);
  useEffect(() => { if (params.get("action")) setParams({}, { replace: true }); }, []); // eslint-disable-line

  const save = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return setFormError("Subject name is required.");
    const payload = { name: form.name.trim(), icon: form.icon.trim() || "📘", desc: form.desc.trim(), chip: form.chip };
    setSaving(true); setFormError("");
    try {
      if (form.key) {
        const { name, icon, desc, chip } = payload;
        const { subject } = await api.teacherSubjectUpdate(form.key, { name, icon, desc, chip });
        setSubjects((list) => list.map((s) => (s.key === subject.key ? { ...s, ...subject } : s))); // only the edited row changes
        toast.success("Subject updated.");
      } else {
        const { subject } = await api.teacherSubjectCreate(payload);
        setSubjects((list) => [...list, { ...subject, active: true, questionCount: 0 }]);
        toast.success("Subject added.");
      }
      setForm(null);
      refreshSubjects();
    } catch (err) { setFormError(messageOf(err)); toast.error(messageOf(err)); }
    setSaving(false);
  };

  const confirmDelete = async () => {
    const s = toDelete; setToDelete(null);
    try {
      const res = await api.teacherSubjectRemove(s.key);
      if (res.archived) { setSubjects((l) => l.map((x) => (x.key === s.key ? { ...x, active: false } : x))); toast.info(res.message); }
      else { setSubjects((l) => l.filter((x) => x.key !== s.key)); toast.success(`Subject deleted (${res.questionsDeleted} questions removed).`); }
      refreshSubjects();
    } catch (err) { toast.error(messageOf(err)); }
  };

  const restore = async (s) => {
    try { await api.teacherSubjectRestore(s.key); setSubjects((l) => l.map((x) => (x.key === s.key ? { ...x, active: true } : x))); toast.success("Subject restored."); refreshSubjects(); }
    catch (err) { toast.error(messageOf(err)); }
  };

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Teacher</span><h2 style={{ marginTop: 12 }}>Subject management</h2><p className="small">Add, edit and remove the subjects students can practise.</p></div>
        <button className="btn" type="button" onClick={() => { setForm({ ...blank }); setFormError(""); }}>+ Add subject</button>
      </div>

      {form && (
        <section className="card" style={{ marginBottom: 22 }}>
          <h3>{form.key ? `Edit subject (${form.key})` : "New subject"}</h3>
          <form onSubmit={save} noValidate>
            <div className="field"><label htmlFor="sname">Name</label>
              <input className="input" id="sname" value={form.name} maxLength={30} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              {form.key && <p className="small muted">The internal id “{form.key}” stays the same so existing questions and results are not affected.</p>}
            </div>
            <div className="field"><label htmlFor="sicon">Icon (emoji)</label>
              <input className="input" id="sicon" value={form.icon} maxLength={8} onChange={(e) => setForm({ ...form, icon: e.target.value })} />
            </div>
            <div className="field"><label htmlFor="sdesc">Description</label>
              <textarea className="input" id="sdesc" rows="2" maxLength={200} value={form.desc} onChange={(e) => setForm({ ...form, desc: e.target.value })} />
            </div>
            <div className="field"><label htmlFor="schip">Colour</label>
              <select className="input" id="schip" value={form.chip} onChange={(e) => setForm({ ...form, chip: e.target.value })}>
                <option value="sky">Blue</option><option value="lemon">Yellow</option><option value="rose">Rose</option>
              </select>
            </div>
            <p className={"field-error" + (formError ? " show" : "")}>{formError}</p>
            <div className="row" style={{ marginTop: 14 }}>
              <button className="btn btn-accent" type="submit" disabled={saving}>{saving ? "Saving…" : form.key ? "Save changes" : "Add subject"}</button>
              <button className="btn btn-ghost" type="button" onClick={() => setForm(null)}>Cancel</button>
            </div>
          </form>
        </section>
      )}

      {loading ? <Loading /> : error ? <ErrorBox message={error} /> : (
        <div className="grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))" }}>
          {subjects.map((s) => (
            <article className="card" key={s.key} style={s.active ? undefined : { opacity: 0.6 }}>
              <div className="row between">
                <div className="icon-chip">{s.icon}</div>
                <span className={"tag " + (s.active ? s.chip : "rose")}>{s.active ? "Active" : "Archived"}</span>
              </div>
              <h3 style={{ marginTop: 12 }}>{s.name}</h3>
              <p className="small">{s.desc || "No description."}</p>
              <p className="small muted" style={{ marginTop: 10 }}>{s.questionCount} active questions</p>
              <div className="row" style={{ marginTop: 14 }}>
                <button className="btn btn-sm btn-ghost" type="button" onClick={() => { setForm({ key: s.key, name: s.name, icon: s.icon, desc: s.desc, chip: s.chip }); setFormError(""); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</button>
                {s.active
                  ? <button className="btn btn-sm btn-ghost" type="button" onClick={() => setToDelete(s)}>Delete</button>
                  : <button className="btn btn-sm btn-ghost" type="button" onClick={() => restore(s)}>Restore</button>}
              </div>
            </article>
          ))}
          {!subjects.length && <div className="card empty"><b>No subjects yet</b><p className="small">Add your first subject.</p></div>}
        </div>
      )}

      {toDelete && (
        <Modal title="Delete subject?" onClose={() => setToDelete(null)} buttons={[
          { label: "Cancel", className: "btn btn-ghost", onClick: () => setToDelete(null) },
          { label: "Delete", className: "btn btn-accent", onClick: confirmDelete },
        ]}>
          “{toDelete.name}” and its {toDelete.questionCount} questions will be permanently deleted.<br /><br />If students have already attempted it, it will be archived (hidden from students) instead, and their history is kept.
        </Modal>
      )}
    </>
  );
}
