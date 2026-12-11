import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import FormField from "../components/FormField.jsx";
import Brand from "../components/Brand.jsx";
import ThemeToggle from "../components/ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { messageOf } from "../services/api.js";
import useFlash from "../hooks/useFlash.js";
import authImg from "../assets/images/auth-illustration.png";
import * as v from "../utils/validation.js";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  useFlash();
  const [values, setValues] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to="/" replace />;

  const rules = { email: v.email, password: v.loginPassword };
  const onChange = (e) => {
    const { name, value } = e.target;
    setValues({ ...values, [name]: value });
    if (errors[name]) setErrors({ ...errors, [name]: rules[name](value) }); // live re-validation once an error showed
  };
  const onBlur = (e) => setErrors({ ...errors, [e.target.name]: rules[e.target.name](e.target.value) });

  const onSubmit = async (e) => {
    e.preventDefault();
    const errs = { email: v.email(values.email), password: v.loginPassword(values.password) };
    setErrors(errs);
    if (errs.email || errs.password) return;
    setLoading(true);
    try {
      const user = await login(values.email.trim().toLowerCase(), values.password);
      toast.success(`Welcome back, ${user.name}!`);
      navigate(user.role === "teacher" ? "/teacher" : "/"); // students return to the landing page, as in Phase 2
    } catch (err) {
      toast.error(err.code === "BAD_CREDENTIALS" ? "Incorrect email or password." : messageOf(err));
      setLoading(false);
    }
  };

  return (
    <main className="auth">
      <section className="auth-visual">
        <Brand />
        <img src={authImg} alt="Illustration of a learner tracking progress milestones" />
        <div>
          <h2>Welcome back to your space of practice</h2>
          <p>Pick up exactly where you left off. Review your saved tests, revisit questions or start a new attempt.</p>
        </div>
        <p className="small">★ Built for focused, self-paced learners.</p>
      </section>

      <section className="auth-form">
        <form className="auth-card reveal" onSubmit={onSubmit} noValidate>
          <h2>Welcome back</h2>
          <p className="small">Sign in to resume your learning journey.</p>
          <div className="oauth">
            <button className="btn btn-ghost" type="button" onClick={() => toast.info("Google sign-in is not connected in this build.")}>Google</button>
            <button className="btn btn-ghost" type="button" onClick={() => toast.info("Apple sign-in is not connected in this build.")}>Apple</button>
          </div>
          <div className="divider">or log in with email</div>
          <FormField id="email" name="email" label="Email address" type="email" placeholder="you@example.com" value={values.email} onChange={onChange} onBlur={onBlur} error={errors.email} />
          <FormField id="password" name="password" label="Password" type="password" placeholder="••••••••" value={values.password} onChange={onChange} onBlur={onBlur} error={errors.password} />
          <div className="row between" style={{ marginTop: 12 }}>
            <label className="small muted"><input type="checkbox" /> Remember me</label>
            <a className="small link" href="#forgot" onClick={(e) => { e.preventDefault(); toast.info("Password reset is not available in this build."); }}>Forgot password?</a>
          </div>
          <button className="btn btn-block" type="submit" style={{ marginTop: 18 }} disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
          <p className="small center" style={{ marginTop: 14 }}>Don't have an account? <Link className="link" to="/signup">Sign up</Link></p>
          <div className="center" style={{ marginTop: 8 }}><ThemeToggle /></div>
        </form>
      </section>
    </main>
  );
}
