import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_USERS } from '../data/seedData';
import { sahulatApi } from '../services/api';
import { User, UserRole } from '../types/sahulat';

const USER_STORAGE_KEY = 'sahulat_auth_user_v1';
const TOKEN_KEY = 'sahulat_token_v1';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  login: (params: { email: string; password: string; role: UserRole }) => Promise<User>;
  register: (params: {
    name: string; email: string; password: string; phone: string; city: string; role: UserRole;
  }) => Promise<User>;
  quickLoginAs: (role: UserRole) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const raw = localStorage.getItem(USER_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as User) : null;
    } catch {
      return null;
    }
  });

  const persist = (nextUser: User | null, token?: string) => {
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
      // ignore storage errors
    }
  };

  // Re-validate the saved session on app start; drop it if the token expired.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    sahulatApi
      .me()
      .then(({ user: fresh }) => persist(fresh))
      .catch((e) => {
        if (e?.status === 401) persist(null);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const login: AuthContextValue['login'] = async (params) => {
    const { token, user: u } = await sahulatApi.login(params);
    persist(u, token);
    return u;
  };

  const register: AuthContextValue['register'] = async (params) => {
    const { token, user: u } = await sahulatApi.register(params);
    persist(u, token);
    return u;
  };

  // Demo buttons sign in to the accounts created by `npm run seed` (password: demo1234).
  const quickLoginAs = (role: UserRole) =>
    login({ email: DEMO_USERS[role].email, password: 'demo1234', role });

  const logout = () => persist(null);

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: Boolean(user), login, register, quickLoginAs, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
