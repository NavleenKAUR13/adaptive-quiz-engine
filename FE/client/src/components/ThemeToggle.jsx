import { useTheme } from "../context/ThemeContext.jsx";
import { toast } from "react-toastify";

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const onClick = () => {
    toggle();
    toast.info(theme === "dark" ? "Light mode enabled" : "Dark mode enabled");
  };
  return (
    <button type="button" title="Toggle dark mode" className="btn btn-ghost btn-sm" style={{ marginLeft: 8, padding: "8px 11px" }} onClick={onClick}>
      {theme === "dark" ? "☀️" : "🌙"}
    </button>
  );
}
