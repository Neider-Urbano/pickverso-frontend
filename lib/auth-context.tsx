"use client";

// Core
import {
  useState,
  useEffect,
  ReactNode,
  useContext,
  createContext,
} from "react";
import Cookies from "js-cookie";

// Api
import { AuthApi, Role, User } from "./api/AuthApi";

// Utils
import { COOKIE_TOKEN_KEY } from "@/middleware";
import { LocalStorageItem } from "./utils/local-storage.util";

interface AuthContextType {
  isAuth: boolean;
  loading: boolean;
  user: User | null;
  isTipster: boolean;
  token: string | null;
  logout: () => void;
  refreshUser: () => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  hasRole: (roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const clearAuthData = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(LocalStorageItem.PV_TOKEN);
    Cookies.remove(COOKIE_TOKEN_KEY);
  };

  const refreshUser = async () => {
    const savedToken = localStorage.getItem(LocalStorageItem.PV_TOKEN);

    if (!savedToken) {
      clearAuthData();
      return;
    }

    try {
      const res = await AuthApi.me();
      setUser(res.data.user);
      setToken(savedToken);

      Cookies.set(COOKIE_TOKEN_KEY, savedToken, {
        expires: 7,
        sameSite: "lax",
      });
    } catch {
      clearAuthData();
    }
  };

  // Recuperar sesión del localStorage al cargar
  useEffect(() => {
    const init = async () => {
      await refreshUser();
      setLoading(false);
    };

    init();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await AuthApi.login({ email, password });
    const newToken = res.data.token;

    setUser(res.data.user);
    setToken(newToken);

    localStorage.setItem(LocalStorageItem.PV_TOKEN, newToken);

    Cookies.set(COOKIE_TOKEN_KEY, newToken, {
      expires: 7,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
    });
  };

  const logout = () => {
    clearAuthData();
  };

  const hasRole = (roles: Role[]): boolean => {
    if (!user) return false;
    return roles.includes(user.role);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuth: !!user,
        isTipster: user?.role === Role.TIPSTER,
        login,
        logout,
        hasRole,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
