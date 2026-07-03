"use client";

// Icons
import {
  Eye,
  Mail,
  Lock,
  User,
  EyeOff,
  Shield,
  Settings,
  BarChart2,
  ArrowRight,
  AlertCircle,
  Eye as EyeIcon,
} from "lucide-react";

// Core
import Link from "next/link";
import { useState, FormEvent } from "react";
import { Input, Button } from "@nextui-org/react";
import { useRouter, useSearchParams } from "next/navigation";

// Api
import { AuthApi, Role } from "@/lib/api/AuthApi";

// Contexts
import { useAuth } from "@/lib/auth-context";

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
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => setIsVisible(!isVisible);

  const roleParam = searchParams.get("role")?.toUpperCase();
  const initialRole =
    roleParam === Role.TIPSTER || roleParam === Role.BETTOR
      ? (roleParam as Role)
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
      await login(form.email, form.password);
      router.push("/");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  const isBettor = form.role === Role.BETTOR;

  return (
    <main className="min-h-screen bg-bg flex flex-col items-center justify-center px-4 py-12">
      {/* HEADER */}
      <div className="mb-7 flex flex-col items-center gap-2 text-center">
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
        <h1 className="text-2xl font-bold text-text mt-1">
          Crea tu cuenta gratis
        </h1>
        <p className="text-text-muted text-sm max-w-xs">
          Únete a la plataforma de transparencia deportiva líder para
          apostadores y expertos.
        </p>
      </div>

      <div className="w-full max-w-[900px] flex flex-col lg:flex-row items-center justify-center gap-6">
        {/* CARD PRINCIPAL */}
        <div className="w-full max-w-[480px] rounded-card bg-bg-card border border-border p-8 shadow-card animate-slide-up">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            {/* ALERT DE ERROR */}
            {error && (
              <div className="rounded-md bg-danger/10 border border-danger/20 px-4 py-3 text-xs text-danger flex items-center gap-2 animate-fade-in">
                <AlertCircle size={14} className="shrink-0" />
                <span className="font-medium">{error}</span>
              </div>
            )}

            {/* SELECTOR DE ROL */}
            <div className="flex flex-col gap-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                ¿CÓMO QUIERES PARTICIPAR?
              </label>
              <div className="grid grid-cols-2 gap-3">
                {/* BETTOR */}
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, role: Role.BETTOR }))}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                    isBettor
                      ? "border-accent bg-bg-hover"
                      : "border-border bg-transparent hover:border-border/80"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      isBettor ? "bg-accent/10" : "bg-bg"
                    }`}
                  >
                    <EyeIcon
                      size={20}
                      className={isBettor ? "text-accent" : "text-text-muted"}
                    />
                  </div>
                  <span
                    className={`text-sm font-bold ${isBettor ? "text-accent" : "text-text-muted"}`}
                  >
                    Apostador
                  </span>
                  <span className="text-[11px] text-text-muted text-center leading-tight">
                    Sigo tipsters y veo sus picks
                  </span>
                </button>

                {/* TIPSTER */}
                <button
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, role: Role.TIPSTER }))}
                  className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${
                    !isBettor
                      ? "border-accent bg-bg-hover"
                      : "border-border bg-transparent hover:border-border/80"
                  }`}
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      !isBettor ? "bg-accent/10" : "bg-bg"
                    }`}
                  >
                    <Settings
                      size={20}
                      className={!isBettor ? "text-accent" : "text-text-muted"}
                    />
                  </div>
                  <span
                    className={`text-sm font-bold ${!isBettor ? "text-accent" : "text-text-muted"}`}
                  >
                    Tipster
                  </span>
                  <span className="text-[11px] text-text-muted text-center leading-tight">
                    Publico pronósticos y los verifico
                  </span>
                </button>
              </div>
            </div>

            {/* EMAIL */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                CORREO ELECTRÓNICO
              </label>
              <Input
                type="email"
                required
                autoComplete="email"
                placeholder="ejemplo@pickverso.com"
                variant="bordered"
                radius="sm"
                value={form.email}
                onValueChange={(value) =>
                  setForm((f) => ({ ...f, email: value }))
                }
                startContent={
                  <Mail className="text-text-faint mr-1" size={16} />
                }
                classNames={{
                  inputWrapper:
                    "bg-transparent border-border group-data-[focus=true]:border-accent h-[44px] transition-colors",
                  input: "text-text placeholder:text-text-faint text-sm",
                }}
              />
            </div>

            {/* USERNAME */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                NOMBRE DE USUARIO
              </label>
              <Input
                type="text"
                required
                autoComplete="username"
                placeholder="tu_usuario"
                variant="bordered"
                radius="sm"
                value={form.username}
                onValueChange={(value) =>
                  setForm((f) => ({ ...f, username: value.toLowerCase() }))
                }
                startContent={
                  <User className="text-text-faint mr-1" size={16} />
                }
                minLength={3}
                maxLength={20}
                pattern="[a-zA-Z0-9_]+"
                title="Solo letras, números y guión bajo"
                classNames={{
                  inputWrapper:
                    "bg-transparent border-border group-data-[focus=true]:border-accent h-[44px] transition-colors",
                  input: "text-text placeholder:text-text-faint text-sm",
                }}
              />
              <span className="text-[10px] text-text-faint">
                Solo letras, números y guión bajo. Ej: experto_picks
              </span>
            </div>

            {/* CONTRASEÑA */}
            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                CONTRASEÑA
              </label>
              <Input
                type={isVisible ? "text" : "password"}
                required
                autoComplete="new-password"
                placeholder="••••••••"
                variant="bordered"
                radius="sm"
                minLength={8}
                value={form.password}
                onValueChange={(value) =>
                  setForm((f) => ({ ...f, password: value }))
                }
                startContent={
                  <Lock className="text-text-faint mr-1" size={16} />
                }
                endContent={
                  <button
                    className="focus:outline-none"
                    type="button"
                    onClick={toggleVisibility}
                  >
                    {isVisible ? (
                      <EyeOff
                        className="text-text-muted hover:text-text transition-colors"
                        size={16}
                      />
                    ) : (
                      <Eye
                        className="text-text-muted hover:text-text transition-colors"
                        size={16}
                      />
                    )}
                  </button>
                }
                classNames={{
                  inputWrapper:
                    "bg-transparent border-border group-data-[focus=true]:border-accent h-[44px] transition-colors",
                  input: "text-text placeholder:text-text-faint text-sm",
                }}
              />
            </div>

            {/* BOTÓN SUBMIT */}
            <Button
              radius="sm"
              type="submit"
              isLoading={loading}
              disabled={loading}
              className="mt-2 h-[44px] font-bold text-bg bg-accent hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 rounded-xl"
            >
              {loading
                ? "Creando cuenta..."
                : `Registrarme como ${isBettor ? "Apostador" : "Tipster"}`}
              {!loading && <ArrowRight size={16} />}
            </Button>
          </form>
        </div>

        {/* CARDS LATERALES */}
        <div className="hidden lg:flex flex-col gap-4 w-[260px] pt-2 shrink-0 -mr-[260px]">
          <div className="rounded-xl bg-bg-card border border-l-4 border-l-accent border-accent/30 p-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-accent" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                JUEGO TRANSPARENTE
              </span>
            </div>

            <p className="text-xs text-text-muted leading-relaxed">
              PickVerso es la única red social donde cada pronóstico es auditado
              y los resultados son inmutables.
            </p>
          </div>

          <div className="rounded-xl bg-bg-card border border-l-4 border-l-white border-border p-5 flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <BarChart2 size={16} className="text-white" />
              <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                MÉTRICAS REALES
              </span>
            </div>
            <p className="text-xs text-text-muted leading-relaxed">
              Visualiza el Yield, ROI y aciertos históricos de cualquier tipster
              antes de seguir sus consejos.
            </p>
          </div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="flex flex-col items-center gap-3 mt-8">
        <p className="text-center text-sm text-text-muted">
          ¿Ya tienes cuenta?{" "}
          <Link
            href="/auth/login"
            className="text-accent hover:underline font-semibold transition-all"
          >
            Ingresar
          </Link>
        </p>
        <div className="flex items-center gap-3 text-[11px] text-text-faint">
          <Link
            href="/terms"
            className="hover:text-text-muted transition-colors"
          >
            Términos
          </Link>
          <span>•</span>
          <Link
            href="/privacy"
            className="hover:text-text-muted transition-colors"
          >
            Privacidad
          </Link>
          <span>•</span>
          <Link
            href="/support"
            className="hover:text-text-muted transition-colors"
          >
            Soporte
          </Link>
        </div>
      </div>
    </main>
  );
}
