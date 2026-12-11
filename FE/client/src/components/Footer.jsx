import { Link } from "react-router-dom";
import Brand from "./Brand.jsx";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div>
          <Brand style={{ color: "#fff" }} />
          <p className="small" style={{ maxWidth: 280 }}>A calm place to practice, test and review.</p>
        </div>
        <div className="stack small"><b style={{ color: "#fff" }}>Product</b><Link to="/subjects">Subjects</Link><Link to="/test-selection">Tests</Link><Link to="/leaderboard">Leaderboard</Link></div>
        <div className="stack small"><b style={{ color: "#fff" }}>Account</b><Link to="/login">Login</Link><Link to="/signup">Signup</Link><Link to="/profile">Profile</Link></div>
      </div>
    </footer>
  );
}
