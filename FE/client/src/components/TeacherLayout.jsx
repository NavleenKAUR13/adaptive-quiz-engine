import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Brand from "./Brand.jsx";
import Modal from "./Modal.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const cls = ({ isActive }) => (isActive ? "active" : "");

// Shell for the separate Teacher Dashboard (same CSS classes as the student shell).
export default function TeacherLayout() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const doLogout = () => { logout(); setConfirmOpen(false); toast.info("You have been signed out."); navigate("/login"); };
  return (
    <div className="shell">
      <aside className="side">
        <Brand />
        <p className="small muted" style={{ marginTop: 14 }}>Teacher: {user && user.name}</p>
        <nav>
          <NavLink to="/teacher" end className={cls}>Teacher Dashboard</NavLink>
          <NavLink to="/teacher/subjects" className={cls}>Subjects</NavLink>
          <NavLink to="/teacher/questions" className={cls}>Questions</NavLink>
          <NavLink to="/dashboard" className={cls}>Student view</NavLink>
          <a href="#signout" onClick={(e) => { e.preventDefault(); setConfirmOpen(true); }}>Sign out</a>
          <ThemeToggle />
        </nav>
        {confirmOpen && (
          <Modal title="Sign out?" onClose={() => setConfirmOpen(false)} buttons={[
            { label: "Cancel", className: "btn btn-ghost", onClick: () => setConfirmOpen(false) },
            { label: "Sign out", className: "btn btn-accent", onClick: doLogout },
          ]}>You will be signed out of Quizzy on this device.</Modal>
        )}
      </aside>
      <main className="main"><Outlet /></main>
    </div>
  );
}
