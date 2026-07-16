"use client";

// Core
import { useRouter } from "next/navigation";

export default function NotFoundPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-bg flex flex-col items-center justify-center px-4">
      <div className="flex flex-col items-center gap-6 text-center animate-slide-up">
        <div className="relative">
          <p className="text-[120px] font-bold leading-none text-bg-card select-none">
            404
          </p>
          <p className="absolute inset-0 flex items-center justify-center text-[120px] font-bold leading-none text-accent/10 select-none blur-sm">
            404
          </p>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-5xl">🔍</span>
          </div>
        </div>

        <div className="flex flex-col gap-2 max-w-sm">
          <h1 className="text-2xl font-bold text-text">Página no encontrada</h1>
          <p className="text-sm text-text-muted leading-relaxed">
            Puede que la URL esté mal escrita.
          </p>
        </div>

        <div className="w-12 h-px bg-border" />

        <div className="flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={() => router.back()}
            className="cursor-pointer rounded-pill bg-accent px-6 py-2.5 text-sm font-semibold text-bg hover:opacity-90 transition-opacity"
          >
            Regresar
          </button>
        </div>

        <p className="text-[11px] text-text-faint mt-4">
          © 2026 PickVerso. La transparencia en el juego.
        </p>
      </div>
    </main>
  );
}
