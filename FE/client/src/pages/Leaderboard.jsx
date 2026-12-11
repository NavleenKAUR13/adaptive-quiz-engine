import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { Loading, ErrorBox } from "../components/Loading.jsx";
import { api, messageOf } from "../services/api.js";

const MEDALS = ["🥈", "🥇", "🥉"];
const MEDAL_BG = ["var(--lemon)", "var(--accent-soft)", "var(--sky)"];

export default function Leaderboard() {
  const [people, setPeople] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("all"); // all | top10 | me

  useEffect(() => {
    let cancelled = false;
    api.leaderboard()
      .then((d) => { if (!cancelled) setPeople(d.people.filter((p) => p.attempts > 0)); }) // already sorted by the server
      .catch((e) => { if (!cancelled) { setError(messageOf(e)); toast.error(messageOf(e)); } })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  // ranks come from the full list; filter() only decides which rows are shown
  const ranked = people.map((p, i) => ({ ...p, rank: i + 1 }));
  const shown = ranked
    .filter((p) => !search.trim() || p.name.toLowerCase().includes(search.trim().toLowerCase()))
    .filter((p) => (view === "top10" ? p.rank <= 10 : view === "me" ? p.isYou : true));
  const slots = [ranked[1], ranked[0], ranked[2]]; // silver, gold, bronze layout

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Community</span><h2 style={{ marginTop: 12 }}>People &amp; leaderboard</h2><p className="small">{people.length ? "Ranked by XP, then accuracy." : "Rankings appear once attempts are recorded."}</p></div>
        <div className="row">
          <input className="input" type="search" placeholder="Search people" style={{ width: 200 }} value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="input" style={{ width: 150 }} value={view} onChange={(e) => setView(e.target.value)}>
            <option value="all">All learners</option><option value="top10">Top 10</option><option value="me">Only me</option>
          </select>
        </div>
      </div>

      {loading ? <Loading /> : error ? <ErrorBox message={error} /> : (
        <>
          <div className="grid g3">
            {slots.map((p, i) => p ? (
              <div className="card" key={p.rank}><div className="icon-chip" style={{ background: MEDAL_BG[i] }}>{MEDALS[i]}</div><b>{p.name}</b><p className="small">{p.xp} XP · {p.accuracy}% accuracy</p></div>
            ) : (
              <div className="card empty" key={i}><div className="icon-chip" style={{ background: MEDAL_BG[i] }}>{MEDALS[i]}</div><b>Rank {i === 1 ? 1 : i === 0 ? 2 : 3}</b><p className="small">Awaiting results</p></div>
            ))}
          </div>

          <section className="card" style={{ marginTop: 22, padding: 0, overflow: "hidden" }}>
            {shown.length ? (
              <table className="table">
                <thead><tr><th>#</th><th>Learner</th><th>Tests</th><th>Accuracy</th><th>Score</th></tr></thead>
                <tbody>
                  {shown.map((p) => (
                    <tr key={p.rank}>
                      <td>{p.rank}</td>
                      <td><div className="row"><span className="avatar">{p.name[0]?.toUpperCase() || "?"}</span><span>{p.name}{p.isYou ? " (you)" : ""}</span></div></td>
                      <td>{p.attempts}</td><td>{p.accuracy}%</td><td>{p.xp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="empty"><div className="icon-chip">🏅</div><b>{people.length ? "No matching learners" : "No rankings yet"}</b><p className="small">{people.length ? "Try a different search or filter." : "Complete a test to populate this board."}</p></div>
            )}
          </section>
        </>
      )}
    </>
  );
}
