import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { api, messageOf } from "../services/api.js";

// Loads GET /api/me/data (sm2 state, history, xp, streak, achievements) once when a page mounts.
export default function useUserData() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    api.myData()
      .then((d) => { if (!cancelled) setData(d); })
      .catch((e) => { if (!cancelled) { setError(messageOf(e)); if (e.status !== 401) toast.error(messageOf(e)); } })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; }; // cleanup: ignore the response if the page was left
  }, []);

  return { data, loading, error };
}
