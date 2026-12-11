import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import FormField from "../components/FormField.jsx";
import Brand from "../components/Brand.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { messageOf } from "../services/api.js";
import authImg from "../assets/images/auth-illustration.png";
import * as v from "../utils/validation.js";

export default function Signup() {
  const { register, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [values, setValues] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const check = (name, value, all = values) => {
    switch (name) {
      case "name": return v.required(value);
      case "email": return v.email(value);
      case "password": return v.strongPassword(value);
      case "confirmPassword": return v.confirm(value, all.password);
      default: return "";
    }
  };
  const onChange = (e) => {
    const { name, value } = e.target;
    const next = { ...values, [name]: value };
    setValues(next);
    const e2 = { ...errors };
    if (errors[name]) e2[name] = check(name, value, next);
    if (name === "password" && next.confirmPassword) e2.confirmPassword = check("confirmPassword", next.confirmPassword, next);
    setErrors(e2);
  };
  const onBlur = (e) => setErrors({ ...errors, [e.target.name]: check(e.target.name, e.target.value) });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = {};
    Object.keys(values).forEach((k) => { errs[k] = check(k, values[k]); });
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    setLoading(true);
    try {
      await register(values.name.trim(), values.email.trim().toLowerCase(), values.password);
      toast.success(`Account created successfully. Please log in, ${values.name.trim()}.`);
      navigate("/login"); // signup does NOT log the user in (same flow as Phase 2)
    } catch (err) {
      toast.error(err.code === "EMAIL_TAKEN" ? "An account with this email already exists." : messageOf(err));
      setLoading(false);
    }
  };

  return (
    <main className="auth">
      <section className="auth-visual">
        <Brand />
        <img src={authImg} alt="Illustration of a learner planning study milestones" />
        <div>
          <h2>Unfold your path of steady mastery</h2>
          <p>Set up your dashboard in minutes and get access to subject libraries, timed tests and detailed answer reviews.</p>
        </div>
        <p className="small">★ Built for focused, self-paced learners.</p>
      </section>

      <section className="auth-form">
        <form className="auth-card reveal" onSubmit={onSubmit} noValidate>
          <h2>Create your account</h2>
          <p className="small">Begin your quiz journey today.</p>
          <div className="oauth">
            <button className="btn btn-ghost" type="button" onClick={() => toast.info("Google sign-up is not connected in this build.")}>Google</button>
            <button className="btn btn-ghost" type="button" onClick={() => toast.info("Apple sign-up is not connected in this build.")}>Apple</button>
          </div>
          <div className="divider">or register with email</div>
          <FormField id="name" name="name" label="Full name" type="text" placeholder="Your name" value={values.name} onChange={onChange} onBlur={onBlur} error={errors.name} />
          <FormField id="email" name="email" label="Email address" type="email" placeholder="you@example.com" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} />
          <FormField id="password" name="password" label="Password" type="password" placeholder="••••••••" hint="At least 8 characters, incl. uppercase, lowercase, number & special character." value={values.password} onChange={onChange} onBlur={onBlur} error={errors.password} />
          <FormField id="confirmPassword" name="confirmPassword" label="Confirm password" type="password" placeholder="••••••••" value={values.confirmPassword} onChange={onChange} onBlur={onBlur} error={errors.confirmPassword} />
          <button className="btn btn-accent btn-block" type="submit" style={{ marginTop: 18 }} disabled={loading}>{loading ? "Creating account…" : "Create free account"}</button>
          <p className="small center" style={{ marginTop: 14 }}>Already have an account? <Link className="link" to="/login">Log in</Link></p>
          <div className="center" style={{ marginTop: 8 }}><ThemeToggle /></div>
        </form>
      </section>
    </main>
  );
}
