"use client";

// Core
import {
  useState,
  useEffect,
  ReactNode,
  useContext,
  createContext,
} from "react";

// Api
import { AuthApi, Role, User } from "./api/AuthApi";

// Utils
import { LocalStorageItem } from "./utils/local-storage.util";

interface AuthContextType {
  isAuth: boolean;
  loading: boolean;
  user: User | null;
  isTipster: boolean;
  token: string | null;
  logout: () => void;
  login: (email: string, password: string) => Promise<void>;
  hasRole: (roles: Role[]) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Recuperar sesión del localStorage al cargar
  useEffect(() => {
    const init = async () => {
      const savedToken = localStorage.getItem(LocalStorageItem.PV_TOKEN);

      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        const res = await AuthApi.me();

        setUser(res.data.user);
        setToken(savedToken);
      } catch {
        localStorage.removeItem(LocalStorageItem.PV_TOKEN);
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  const login = async (email: string, password: string) => {
    const res = await AuthApi.login({ email, password });
    setUser(res.data.user);
    setToken(res.data.token);
    localStorage.setItem(LocalStorageItem.PV_TOKEN, res.data.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem(LocalStorageItem.PV_TOKEN);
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
