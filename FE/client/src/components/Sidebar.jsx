import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import Brand from "./Brand.jsx";
import Modal from "./Modal.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const cls = ({ isActive }) => (isActive ? "active" : "");

// the left navigation used by every logged-in page (dashboard, subjects, ...)
export default function Sidebar() {
  const { logout, isTeacher } = useAuth();
  const navigate = useNavigate();
  const [confirmOpen, setConfirmOpen] = useState(false); // modal visibility

  const doLogout = () => {
    logout();
    setConfirmOpen(false);
    toast.info("You have been signed out.");
    navigate("/login");
  };

  return (
    <aside className="side">
      <Brand />
      <nav>
        <NavLink to="/dashboard" className={cls}>Dashboard</NavLink>
        <NavLink to="/subjects" className={cls}>Subjects</NavLink>
        <NavLink to="/test-selection" className={cls}>Tests</NavLink>
        <NavLink to="/result" className={cls}>Results &amp; review</NavLink>
        <NavLink to="/leaderboard" className={cls}>People</NavLink>
        <NavLink to="/profile" className={cls}>Profile</NavLink>
        {isTeacher && <NavLink to="/teacher" className={cls}>Teacher</NavLink>}
        <NavLink to="/career-selection" className={cls}>Your track</NavLink>
        <NavLink to="/about" className={cls}>About</NavLink>
        <NavLink to="/contact" className={cls}>Contact</NavLink>
        <a href="#signout" onClick={(e) => { e.preventDefault(); setConfirmOpen(true); }}>Sign out</a>
        <ThemeToggle />
      </nav>
      {confirmOpen && (
        <Modal
          title="Sign out?"
          onClose={() => setConfirmOpen(false)}
          buttons={[
            { label: "Cancel", className: "btn btn-ghost", onClick: () => setConfirmOpen(false) },
            { label: "Sign out", className: "btn btn-accent", onClick: doLogout },
          ]}
        >
          You will be signed out of Quizzy on this device.
        </Modal>
      )}
    </aside>
  );
}
