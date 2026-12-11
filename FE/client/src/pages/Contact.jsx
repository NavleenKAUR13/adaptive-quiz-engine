import { useState } from "react";
import { toast } from "react-toastify";
import FormField from "../components/FormField.jsx";
import * as v from "../utils/validation.js";

const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});

  const onChange = (e) => setValues({ ...values, [e.target.name]: e.target.value });
  const onSubmit = (e) => {
    e.preventDefault();
    const errs = { name: v.required(values.name), email: v.email(values.email), subject: v.required(values.subject), message: v.required(values.message) };
    setErrors(errs);
    if (Object.values(errs).some(Boolean)) return;
    // The Phase 2 backend has no contact endpoint, so nothing is sent anywhere.
    toast.success(`Thanks, ${values.name.trim()}! Your message form works, but no email is sent in this build.`);
    setValues(empty);
  };

  return (
    <>
      <div className="page-head">
        <div><span className="pill">Contact</span><h2 style={{ marginTop: 12 }}>Get in touch</h2><p className="small">Questions, feedback or a bug to report — we'd like to hear it.</p></div>
      </div>
      <section className="grid g2">
        <section className="card">
          <h3>Send a message</h3>
          <form className="stack" style={{ marginTop: 14 }} onSubmit={onSubmit} noValidate>
            <FormField id="cname" name="name" label="Name" type="text" placeholder="Your name" value={values.name} onChange={onChange} error={errors.name} />
            <FormField id="cemail" name="email" label="Email" type="email" placeholder="you@example.com" value={values.email} onChange={onChange} error={errors.email} />
            <FormField id="csubject" name="subject" label="Subject" type="text" placeholder="What's this about?" value={values.subject} onChange={onChange} error={errors.subject} />
            <FormField id="cmessage" label="Message" error={errors.message}>
              <textarea className="input" id="cmessage" name="message" rows="5" placeholder="How can we help?" value={values.message} onChange={onChange} />
            </FormField>
            <button className="btn btn-accent btn-block" type="submit" style={{ marginTop: 6 }}>Send message</button>
          </form>
        </section>
        <section className="card">
          <h3>Contact information</h3>
          <div className="stack small" style={{ marginTop: 14 }}>
            <div className="option" style={{ cursor: "default" }}>📧 support@quizzy.example</div>
            <div className="option" style={{ cursor: "default" }}>🕘 Replies within 1–2 business days</div>
            <div className="option" style={{ cursor: "default" }}>📍 Remote-first team</div>
          </div>
          <h3 style={{ marginTop: 22 }}>FAQ</h3>
          <div className="stack small" style={{ marginTop: 14 }}>
            <div className="option" style={{ cursor: "default" }}><b>Is Test 1 &amp; 2 really free?</b><br />Yes — every subject's first two tests are free, always.</div>
            <div className="option" style={{ cursor: "default" }}><b>What does Premium unlock?</b><br />Test 3 for every subject, our most advanced question set.</div>
            <div className="option" style={{ cursor: "default" }}><b>Is my progress saved?</b><br />Yes, it's tied to your account and persists across sessions.</div>
          </div>
        </section>
      </section>
    </>
  );
}
