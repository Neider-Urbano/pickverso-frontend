"use client";

// Core
import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";

// Providers
import { useAuth } from "@/lib/auth-context";

// Icons
import { Mail, Lock, Eye, EyeOff } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await login(form.email, form.password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-[420px] animate-slide-up flex flex-col gap-6">
        {/* LOGO */}
        <div className="flex flex-col items-center gap-2 text-center">
          <Link href="/" className="inline-flex items-center gap-2">
            <svg
              width="32"
              height="32"
              viewBox="0 0 28 28"
              className="text-accent"
            >
              <polygon
                points="14,2 17,10 26,10 19,15.5 21.5,24 14,19 6.5,24 9,15.5 2,10 11,10"
                fill="currentColor"
              />
            </svg>
            <span className="text-2xl font-bold tracking-tight text-text">
              Pick<span className="text-accent">Verso</span>
            </span>
          </Link>
          <p className="text-text-muted text-sm mt-1">
            Inicia sesión en tu cuenta
          </p>
        </div>

        {/* CARD */}
        <div className="rounded-card bg-bg-card border border-border p-8 shadow-card">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* ERROR */}
            {error && (
              <div className="rounded-md bg-danger/10 border border-danger/20 px-4 py-3 text-xs text-danger flex items-center gap-2 animate-fade-in">
                <span>⚠️</span>
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* EMAIL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                EMAIL
              </label>
              <div className="relative flex items-center">
                <Mail
                  size={15}
                  className="absolute left-3 text-text-faint pointer-events-none"
                />
                <input
                  type="email"
                  required
                  autoComplete="email"
                  placeholder="tu@email.com"
                  value={form.email}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, email: e.target.value }))
                  }
                  className="w-full rounded-lg bg-bg border border-border pl-9 pr-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
                />
              </div>
            </div>

            {/* CONTRASEÑA */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                  CONTRASEÑA
                </label>
                <Link
                  href="/auth/forgot-password"
                  className="text-[11px] text-accent hover:underline font-medium"
                >
                  ¿Olvidaste tu contraseña?
                </Link>
              </div>
              <div className="relative flex items-center">
                <Lock
                  size={15}
                  className="absolute left-3 text-text-faint pointer-events-none"
                />
                <input
                  type={isVisible ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, password: e.target.value }))
                  }
                  className="w-full rounded-lg bg-bg border border-border pl-9 pr-10 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
                />
                <button
                  type="button"
                  onClick={() => setIsVisible(!isVisible)}
                  className="absolute right-3 text-text-muted hover:text-text transition-colors focus:outline-none"
                >
                  {isVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {/* REMEMBER ME */}
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border border-border bg-bg accent-accent cursor-pointer"
              />
              <span className="text-xs text-text-muted">
                Mantener sesión iniciada
              </span>
            </label>

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="mt-1 h-[44px] rounded-xl bg-accent font-bold text-bg text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>

            {/* DIVIDER */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-border" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                O CONTINÚA CON
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* SOCIAL BUTTONS */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                className="flex items-center justify-center gap-2 h-[44px] rounded-xl border border-border bg-transparent hover:bg-bg-hover transition-colors text-sm font-medium text-text"
              >
                <svg width="16" height="16" viewBox="0 0 24 24">
                  <path
                    fill="#4285F4"
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                  />
                </svg>
                Google
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 h-[44px] rounded-xl border border-border bg-transparent hover:bg-bg-hover transition-colors text-sm font-medium text-text"
              >
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                Apple
              </button>
            </div>
          </form>
        </div>

        {/* FOOTER */}
        <div className="flex flex-col items-center gap-4">
          <p className="text-center text-sm text-text-muted">
            ¿No tienes cuenta?{" "}
            <Link
              href="/auth/register"
              className="text-accent hover:underline font-semibold"
            >
              Regístrate gratis
            </Link>
          </p>
        </div>
      </div>

      {/* COPYRIGHT */}
      <div className="absolute bottom-5 w-full flex items-center justify-between px-8">
        <span className="text-[11px] text-text-faint">
          © 2024 PickVerso. La transparencia en el juego.
        </span>
        <div className="flex items-center gap-4">
          <Link
            href="/privacy"
            className="text-[11px] text-text-faint hover:text-text-muted transition-colors"
          >
            Privacidad
          </Link>
          <Link
            href="/terms"
            className="text-[11px] text-text-faint hover:text-text-muted transition-colors"
          >
            Términos
          </Link>
          <Link
            href="/security"
            className="text-[11px] text-text-faint hover:text-text-muted transition-colors"
          >
            Seguridad
          </Link>
        </div>
      </div>
    </main>
  );
}
