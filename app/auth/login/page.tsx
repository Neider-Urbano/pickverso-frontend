"use client";

import Link from "next/link";
import { useState, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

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
    <main className="min-h-screen bg-bg flex items-center justify-center px-4">
      <div className="w-full max-w-md animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2 group">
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
            <span className="text-2xl font-bold">
              Pick<span className="text-accent">Verso</span>
            </span>
          </Link>
          <p className="text-text-muted text-sm mt-2">
            Inicia sesión en tu cuenta
          </p>
        </div>

        {/* Card */}
        <div className="rounded-card bg-bg-card border border-border p-8">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* Error */}
            {error && (
              <div className="rounded-lg bg-danger/10 border border-danger/20 px-4 py-3 text-sm text-danger animate-fade-in">
                ⚠️ {error}
              </div>
            )}

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-muted">
                Email
              </label>
              <input
                type="email"
                required
                autoComplete="email"
                placeholder="tu@email.com"
                value={form.email}
                onChange={(e) =>
                  setForm((f) => ({ ...f, email: e.target.value }))
                }
                className="
                  rounded-lg bg-bg border border-border px-4 py-2.5
                  text-sm text-text placeholder:text-text-faint
                  focus:outline-none focus:border-accent transition-colors
                "
              />
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-text-muted">
                  Contraseña
                </label>
              </div>
              <input
                type="password"
                required
                autoComplete="current-password"
                placeholder="••••••••"
                value={form.password}
                onChange={(e) =>
                  setForm((f) => ({ ...f, password: e.target.value }))
                }
                className="
                  rounded-lg bg-bg border border-border px-4 py-2.5
                  text-sm text-text placeholder:text-text-faint
                  focus:outline-none focus:border-accent transition-colors
                "
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="
                mt-2 rounded-pill bg-accent py-2.5 text-sm font-semibold text-bg
                hover:bg-accent-dim transition-colors disabled:opacity-50 disabled:cursor-not-allowed
              "
            >
              {loading ? "Ingresando..." : "Ingresar"}
            </button>
          </form>
        </div>

        {/* Link a registro */}
        <p className="text-center text-sm text-text-muted mt-6">
          ¿No tienes cuenta?{" "}
          <Link
            href="/auth/register"
            className="text-accent hover:underline font-medium"
          >
            Regístrate gratis
          </Link>
        </p>
      </div>
    </main>
  );
}
