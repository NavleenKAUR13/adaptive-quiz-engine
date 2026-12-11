// Reusable modal (replaces browser confirm()/alert()). Same look as the Phase 2 Notify.showModal.
export default function Modal({ title, children, buttons = [], onClose }) {
  return (
    <div
      className="qz-modal-backdrop"
      style={{ position: "fixed", inset: 0, background: "rgba(20,16,24,.45)", zIndex: 9998, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}
      onClick={(e) => { if (e.target === e.currentTarget && onClose) onClose(); }}
    >
      <div className="card qz-modal-card" style={{ maxWidth: 420, width: "100%", animation: "none" }}>
        {title && <h3 style={{ marginTop: 0 }}>{title}</h3>}
        <div className="small" style={{ margin: "8px 0 18px", lineHeight: 1.6 }}>{children}</div>
        <div className="row" style={{ gap: 10, justifyContent: "flex-end" }}>
          {buttons.map((b) => (
            <button key={b.label} type="button" className={b.className || "btn btn-ghost"} onClick={b.onClick}>{b.label}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
