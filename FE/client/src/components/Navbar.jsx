import { Link, NavLink } from "react-router-dom";
import Brand from "./Brand.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const cls = ({ isActive }) => (isActive ? "active" : "");

// Public top navigation (landing page)
export default function Navbar() {
  const { isAuthenticated, isTeacher } = useAuth();
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Brand />
        <nav className="nav-links">
          <NavLink to="/" end className={cls}>Home</NavLink>
          <NavLink to="/dashboard" className={cls}>Dashboard</NavLink>
          <NavLink to="/subjects" className={cls}>Subjects</NavLink>
          <NavLink to="/leaderboard" className={cls}>Leaderboard</NavLink>
          <NavLink to="/profile" className={cls}>Profile</NavLink>
          {isTeacher && <NavLink to="/teacher" className={cls}>Teacher</NavLink>}
        </nav>
        <ThemeToggle />
        {isAuthenticated
          ? <Link className="btn btn-sm" to="/dashboard">Dashboard</Link>
          : <Link className="btn btn-sm" to="/login">Sign in</Link>}
      </div>
    </header>
  );
}
