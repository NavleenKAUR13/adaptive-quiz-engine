import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";

// Shows a one-off message passed through <Navigate state={{ flash: "..." }} />.
export default function useFlash() {
  const location = useLocation();
  useEffect(() => {
    if (location.state && location.state.flash) toast.warning(location.state.flash);
  }, [location.key]); // eslint-disable-line react-hooks/exhaustive-deps
}
