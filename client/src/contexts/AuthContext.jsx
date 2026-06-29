import { createContext, useContext, useEffect, useState } from "react";
import { authApi } from "../api/auth.api.js";
import { setTokens, getAccessToken } from "../api/axios.js";

const AuthCtx = createContext(null);
export const useAuth = () => useContext(AuthCtx);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (!getAccessToken()) { setLoading(false); return; }
      try {
        const { user } = await authApi.me();
        setUser(user);
      } catch { setTokens(null, null); }
      setLoading(false);
    })();
  }, []);

  const login = async (email, password) => {
    const data = await authApi.login({ email, password });
    setTokens(data.accessToken, data.refreshToken);
    setUser(data.user);
    return data.user;
  };

  const register = async (payload) => {
    const data = await authApi.register(payload);
    setTokens(data.accessToken, data.refreshToken);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try { await authApi.logout(localStorage.getItem("refreshToken")); } catch {}
    setTokens(null, null);
    setUser(null);
  };

  return (
    <AuthCtx.Provider value={{ user, loading, login, register, logout, setUser }}>
      {children}
    </AuthCtx.Provider>
  );
}
