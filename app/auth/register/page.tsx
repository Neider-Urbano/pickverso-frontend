"use client";

import Link from "next/link";
import { useAuth } from "@/lib/auth-context";
import { AuthApi, Role } from "@/lib/api/AuthApi";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, FormEvent, useEffect } from "react";

interface FormState {
  email: string;
  username: string;
  password: string;
  role: Role;
}

export default function RegisterPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login } = useAuth();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const roleParam = searchParams.get("role")?.toUpperCase();

  const initialRole =
    roleParam === Role.TIPSTER || roleParam === Role.BETTOR
      ? roleParam
      : Role.BETTOR;

  const [form, setForm] = useState<FormState>({
    email: "",
    username: "",
    password: "",
    role: initialRole,
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await AuthApi.register({
        email: form.email,
        username: form.username,
        password: form.password,
        role: form.role,
      });
      // Login automático después del registro
      await login(form.email, form.password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        {/* Logo */}
        <div className="text-center mb-8">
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
            <span className="text-2xl font-bold">
              Pick<span className="text-accent">Verso</span>
            </span>
          </Link>
          <p className="text-text-muted text-sm mt-2">Crea tu cuenta gratis</p>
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

            {/* Selector de rol */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-muted">
                Quiero registrarme como
              </label>
              <div className="grid grid-cols-2 gap-3">
                {(
                  [
                    {
                      value: "BETTOR",
                      icon: "👁️",
                      title: "Apostador",
                      desc: "Sigo tipsters y veo sus picks",
                    },
                    {
                      value: "TIPSTER",
                      icon: "⭐",
                      title: "Tipster",
                      desc: "Publico pronósticos y los verifico",
                    },
                  ] as {
                    value: Role;
                    icon: string;
                    title: string;
                    desc: string;
                  }[]
                ).map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, role: opt.value }))}
                    className={`
                      flex flex-col items-center gap-1.5 rounded-card border p-4
                      transition-all text-center
                      ${
                        form.role === opt.value
                          ? "border-accent bg-accent/10 shadow-accent-glow"
                          : "border-border hover:border-border-bright"
                      }
                    `}
                  >
                    <span className="text-2xl">{opt.icon}</span>
                    <span
                      className={`text-sm font-semibold ${form.role === opt.value ? "text-accent" : "text-text"}`}
                    >
                      {opt.title}
                    </span>
                    <span className="text-xs text-text-muted leading-tight">
                      {opt.desc}
                    </span>
                  </button>
                ))}
              </div>
            </div>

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

            {/* Username */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-muted">
                Nombre de usuario
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted text-sm">
                  @
                </span>
                <input
                  type="text"
                  required
                  autoComplete="username"
                  placeholder="tu_usuario"
                  minLength={3}
                  maxLength={20}
                  pattern="[a-zA-Z0-9_]+"
                  title="Solo letras, números y guión bajo"
                  value={form.username}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      username: e.target.value.toLowerCase(),
                    }))
                  }
                  className="
                    w-full rounded-lg bg-bg border border-border pl-8 pr-4 py-2.5
                    text-sm text-text placeholder:text-text-faint
                    focus:outline-none focus:border-accent transition-colors
                  "
                />
              </div>
              <p className="text-xs text-text-faint">
                Solo letras, números y guión bajo. Ej: carlos_tip
              </p>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-muted">
                Contraseña
              </label>
              <input
                type="password"
                required
                autoComplete="new-password"
                placeholder="Mínimo 8 caracteres"
                minLength={8}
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
              {loading
                ? "Creando cuenta..."
                : `Registrarme como ${form.role === "TIPSTER" ? "Tipster" : "Apostador"}`}
            </button>
          </form>
        </div>

        {/* Link a login */}
        <p className="text-center text-sm text-text-muted mt-6">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/auth/login"
            className="text-accent hover:underline font-medium"
          >
            Ingresar
          </Link>
        </p>
      </div>
    </main>
  );
}
