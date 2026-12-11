// Loading / error / empty states shared by pages.
export function Loading({ text = "Loading…" }) {
  return (
    <div className="card" style={{ marginTop: 18 }}>
      <p className="small" style={{ margin: 0 }}>{text}</p>
      <div style={{ marginTop: 16 }}><div className="skeleton skel-80"></div><div className="skeleton skel-60"></div><div className="skeleton skel-40"></div></div>
    </div>
  );
}

export function ErrorBox({ message }) {
  return (
    <div className="card empty" style={{ marginTop: 18 }}>
      <div className="icon-chip" style={{ background: "var(--accent-soft)" }}>⚠️</div>
      <b>Something went wrong</b><p className="small">{message}</p>
    </div>
  );
}

export function Empty({ icon = "🗂️", title, text, children, bg }) {
  return (
    <div className="empty" style={{ marginTop: 14 }}>
      <div className="icon-chip" style={bg ? { background: bg } : undefined}>{icon}</div>
      <b>{title}</b><p className="small">{text}</p>{children}
    </div>
  );
}
