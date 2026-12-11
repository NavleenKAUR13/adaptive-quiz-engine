import { Navigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

// <ProtectedRoute>            -> must be logged in
// <ProtectedRoute role="teacher"> -> must also have that role
export default function ProtectedRoute({ role, children }) {
  const { isAuthenticated, user } = useAuth();
  const location = useLocation();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname, flash: "Please login to continue." }} />;
  }
  if (role && user.role !== role) {
    return <Navigate to="/dashboard" replace state={{ flash: `That page is only for ${role}s.` }} />;
  }
  return children;
}
