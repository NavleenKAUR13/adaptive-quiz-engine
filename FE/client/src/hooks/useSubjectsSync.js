import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { refreshSubjects, subscribeSubjects } from "../utils/subjectsStore.js";

// Fetches the live subject list on load, on every page change and when the tab regains focus,
// and re-renders only when the list actually changed (no page reload).
export default function useSubjectsSync() {
  const [, setTick] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => subscribeSubjects(() => setTick((n) => n + 1)), []);
  useEffect(() => { refreshSubjects(); }, [pathname]);
  useEffect(() => {
    const onFocus = () => refreshSubjects();
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);
}
