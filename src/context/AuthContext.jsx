import { createContext, useContext, useEffect, useState } from "react";
import { DEMO_USERS } from "../data/seedData";
import { sahulatApi } from "../services/api";
const USER_STORAGE_KEY = "sahulat_auth_user_v1";
const TOKEN_KEY = "sahulat_token_v1";
const AuthContext = createContext(void 0);
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const persist = (nextUser, token) => {
    setUser(nextUser);
    try {
      if (nextUser && token) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
        localStorage.setItem(TOKEN_KEY, token);
      } else if (nextUser) {
        localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(nextUser));
      } else {
        localStorage.removeItem(USER_STORAGE_KEY);
        localStorage.removeItem(TOKEN_KEY);
      }
    } catch {
    }
  };
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    sahulatApi.me().then(({ user: fresh }) => persist(fresh)).catch((e) => {
      if (e?.status === 401) persist(null);
    });
  }, []);
  const login = async (params) => {
    const { token, user: u } = await sahulatApi.login(params);
    persist(u, token);
    return u;
  };
  const register = async (params) => {
    const { token, user: u } = await sahulatApi.register(params);
    persist(u, token);
    return u;
  };
  const quickLoginAs = (role) => login({ email: DEMO_USERS[role].email, password: "demo1234", role });
  const adminLogin = async (params) => {
    const { token, user: u } = await sahulatApi.adminLogin(params);
    persist(u, token);
    return u;
  };

  const logout = () => persist(null);
  return <AuthContext.Provider
    value={{ user, isAuthenticated: Boolean(user), login, register, quickLoginAs, adminLogin, logout }}
  >
      {children}
    </AuthContext.Provider>;
};
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
