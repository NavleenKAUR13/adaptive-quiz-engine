// One labelled input with an inline error message (same markup/classes as the Phase 2 forms).
export default function FormField({ id, label, error, hint, children, ...inputProps }) {
  return (
    <div className={"field" + (error ? " has-error" : "")}>
      <label htmlFor={id}>{label}</label>
      {children || <input className="input" id={id} {...inputProps} />}
      {hint && <p className="password-hint">{hint}</p>}
      <p className={"field-error" + (error ? " show" : "")} id={id + "-error"}>{error}</p>
    </div>
  );
}
