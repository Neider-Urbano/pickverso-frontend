"use client";

import { useState } from "react";
import { Eye, EyeOff, X } from "lucide-react";
import { UserApi } from "@/lib/api/UserApi";
import { toast } from "sonner";

interface ChangePasswordModalProps {
  onClose: () => void;
}

export default function ChangePasswordModal({
  onClose,
}: ChangePasswordModalProps) {
  const [showNext, setShowNext] = useState(false);
  const [showCurrent, setShowCurrent] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [form, setForm] = useState({
    current: "",
    next: "",
    confirm: "",
  });

  const handleSubmit = async () => {
    setError(null);

    if (form.next !== form.confirm) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (form.next.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres");
      return;
    }

    setLoading(true);
    try {
      await UserApi.updatePassword({
        newPassword: form.next,
        currentPassword: form.current,
      });

      onClose();
      toast.success("Contraseña actualizada correctamente");
    } catch {
      setError("Error al cambiar la contraseña");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md rounded-card bg-bg-card border border-border p-6 shadow-card animate-slide-up flex flex-col gap-5">
        {/* Header */}
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-text">Cambiar contraseña</h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Error */}
        {error && (
          <div className="rounded-md bg-danger/10 border border-danger/20 px-4 py-3 text-xs text-danger">
            ⚠️ {error}
          </div>
        )}

        {/* Current password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Contraseña actual
          </label>
          <div className="relative flex items-center">
            <input
              type={showCurrent ? "text" : "password"}
              placeholder="••••••••"
              value={form.current}
              onChange={(e) =>
                setForm((f) => ({ ...f, current: e.target.value }))
              }
              className="w-full rounded-lg bg-bg border border-border px-4 pr-10 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
            />
            <button
              type="button"
              onClick={() => setShowCurrent(!showCurrent)}
              className="absolute right-3 text-text-muted hover:text-text transition-colors"
            >
              {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {/* New password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Nueva contraseña
          </label>
          <div className="relative flex items-center">
            <input
              type={showNext ? "text" : "password"}
              placeholder="••••••••"
              value={form.next}
              onChange={(e) => setForm((f) => ({ ...f, next: e.target.value }))}
              className="w-full rounded-lg bg-bg border border-border px-4 pr-10 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
            />
            <button
              type="button"
              onClick={() => setShowNext(!showNext)}
              className="absolute right-3 text-text-muted hover:text-text transition-colors"
            >
              {showNext ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        {/* Confirm password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Confirmar contraseña
          </label>
          <input
            type="password"
            placeholder="••••••••"
            value={form.confirm}
            onChange={(e) =>
              setForm((f) => ({ ...f, confirm: e.target.value }))
            }
            className="w-full rounded-lg bg-bg border border-border px-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-pill border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors"
          >
            Cancelar
          </button>
          <button
            onClick={handleSubmit}
            disabled={loading || !form.current || !form.next || !form.confirm}
            className="px-5 py-2 rounded-pill bg-accent text-sm font-semibold text-bg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Guardando..." : "Guardar"}
          </button>
        </div>
      </div>
    </div>
  );
}
