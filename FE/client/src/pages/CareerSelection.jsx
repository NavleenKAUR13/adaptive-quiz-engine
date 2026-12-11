import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { SPECIALIZATIONS, getSelection, saveSpecialization } from "../utils/career.js";

export default function CareerSelection() {
  const navigate = useNavigate();
  const selection = getSelection();
  const config = SPECIALIZATIONS[selection && selection.career] || SPECIALIZATIONS.engineering;
  const [picked, setPicked] = useState(selection && selection.specialization ? selection.specialization : null);

  const pick = (key) => { setPicked(key); saveSpecialization(key); };

  return (
    <>
      <div className="page-head">
        <div>
          <span className="pill">{config.icon} {config.label} track</span>
          <h2 style={{ marginTop: 12 }}>{config.heading}</h2>
          <p className="small">{config.sub}</p>
        </div>
        <Link className="small link" to="/">← Back to home</Link>
      </div>
      <div className="grid g4">
        {config.options.map((opt) => (
          <button key={opt.key} type="button" className={"card card-hover center specialization-option" + (picked === opt.key ? " selected" : "")} onClick={() => pick(opt.key)}>
            <div className="icon-chip" style={{ margin: "0 auto" }}>{opt.icon}</div>
            <h3 style={{ marginTop: 12 }}>{opt.title}</h3>
            <p className="small">{opt.desc}</p>
          </button>
        ))}
      </div>
      <div className="row" style={{ marginTop: 26 }}>
        <button type="button" className="btn btn-accent" disabled={!picked} onClick={() => navigate("/signup")}>Continue</button>
      </div>
    </>
  );
}
