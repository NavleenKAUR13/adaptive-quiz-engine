import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import SubjectCard from "../components/SubjectCard.jsx";
import { api, messageOf } from "../services/api.js";
import { SUBJECTS } from "../utils/constants.js";

export default function Subjects() {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");   // search box text
  const [counts, setCounts] = useState(null); // per-subject question counts from the API

  useEffect(() => {
    api.publicStats().then((s) => setCounts(s.perSubject)).catch((e) => toast.error(messageOf(e)));
  }, []);

  // filter(): the chips and the search box both just set `search`
  const list = SUBJECTS.filter((s) => !search || s.name.toLowerCase().includes(search.toLowerCase()));

  const runSearch = () => {
    const val = search.trim();
    if (!val) return toast.warning("Please enter a subject.");
    const match = SUBJECTS.find((s) => s.name.toLowerCase() === val.toLowerCase()) || SUBJECTS.find((s) => s.name.toLowerCase().includes(val.toLowerCase()));
    if (match) {
      toast.success(`Found "${match.name}" — showing its tests.`);
      navigate(`/test-selection/${encodeURIComponent(match.key)}`);
    } else {
      toast.error(`No subject matching "${val}" yet. Try ${SUBJECTS.map((s) => s.name).join(", ")}.`);
    }
  };

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Library</span><h2 style={{ marginTop: 12 }}>Subjects</h2><p className="small">Pick a subject to see its available tests.</p></div>
        <div className="row">
          <input className="input" type="search" placeholder="Search subjects" style={{ width: 220 }} value={search}
            onChange={(e) => setSearch(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") runSearch(); }} />
          <button className="btn btn-ghost btn-sm" type="button" onClick={runSearch}>Filter</button>
        </div>
      </div>

      <div className="row" style={{ flexWrap: "wrap", marginBottom: 18 }}>
        <span className="tag" style={{ cursor: "pointer" }} onClick={() => setSearch("")}>All</span>
        {SUBJECTS.map((s) => (
          <span key={s.key} className={"tag " + s.chip} style={{ cursor: "pointer" }} onClick={() => setSearch(s.name)}>{s.name}</span>
        ))}
      </div>

      <div className="grid g3">
        {list.map((s, i) => <SubjectCard key={s.key} subject={s} colorIndex={i} questionCount={counts ? counts[s.key] ?? 0 : undefined} />)}
        {!list.length && (
          <div className="card empty"><div className="icon-chip">🔍</div><b>No matching subject</b><p className="small">Try {SUBJECTS.map((s) => s.name).join(", ")}.</p></div>
        )}
      </div>
    </>
  );
}
