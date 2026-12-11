import { createContext, useContext, useEffect, useState, useCallback } from "react";
import { toast } from "react-toastify";
import { api, session } from "../services/api.js";

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  // restore the login from sessionStorage (same behaviour as Phase 2)
  const [user, setUser] = useState(() => (session.getToken() ? session.getUser() : null));

  // re-check the token with the server once (refreshes the role/name from MongoDB)
  useEffect(() => {
    if (session.getToken()) {
      api.me().then((d) => { session.setUser(d.user); setUser(d.user); }).catch(() => {});
    }
  }, []);

  // the Axios interceptor fires this when the server says the token is expired/invalid
  useEffect(() => {
    const onUnauthorized = (e) => {
      setUser(null);
      toast.warning(e.detail === "TOKEN_EXPIRED" ? "Your session expired. Please log in again." : "Please login to continue.");
    };
    window.addEventListener("quizzy:unauthorized", onUnauthorized);
    return () => window.removeEventListener("quizzy:unauthorized", onUnauthorized);
  }, []);

  const login = useCallback(async (email, password) => {
    const d = await api.login(email, password);
    session.set(d.token, d.user);
    setUser(d.user);
    return d.user;
  }, []);

  const register = useCallback((name, email, password) => api.register(name, email, password), []);

  const logout = useCallback(() => { session.clear(); setUser(null); }, []);

  const updateUser = useCallback((u) => { session.setUser(u); setUser(u); }, []);

  const value = {
    user, login, register, logout, updateUser,
    isAuthenticated: !!user,
    role: user ? user.role : null,
    isTeacher: !!user && user.role === "teacher",
  };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
