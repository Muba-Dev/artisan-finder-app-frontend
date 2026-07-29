"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import type { User, AuthResponse } from "@/types";
import { api, setToken, clearToken } from "@/lib/api";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (data: { name: string; email: string; password: string; phone: string; role: "CUSTOMER" | "ARTISAN" }) => Promise<User>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const USER_STORAGE_KEY = "artisan_finder_user";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(USER_STORAGE_KEY);
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem(USER_STORAGE_KEY);
      }
    }
    setLoading(false);
  }, []);

  function persist(authData: AuthResponse) {
    setToken(authData.token);
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(authData.user));
    setUser(authData.user);
  }

  async function login(email: string, password: string) {
    const data = await api.post<AuthResponse>("/api/auth/login", { email, password });
    persist(data);
    return data.user;
  }

  async function register(data: { name: string; email: string; password: string; phone: string; role: "CUSTOMER" | "ARTISAN" }) {
    const res = await api.post<AuthResponse>("/api/auth/register", data);
    persist(res);
    return res.user;
  }

  function logout() {
    clearToken();
    localStorage.removeItem(USER_STORAGE_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within an AuthProvider");
  return ctx;
}
