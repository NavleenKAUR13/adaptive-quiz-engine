import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar.jsx";
import useFlash from "../hooks/useFlash.js";

// "shell" = sidebar + main area (existing CSS classes). Pages render inside <Outlet />.
export default function AppLayout() {
  useFlash();
  return (
    <div className="shell">
      <Sidebar />
      <main className="main"><Outlet /></main>
    </div>
  );
}
