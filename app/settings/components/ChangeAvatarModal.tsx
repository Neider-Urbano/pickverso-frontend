// Core
import { toast } from "sonner";
import { useState, useRef } from "react";

// Icons
import { X, Upload } from "lucide-react";
import { UserApi } from "@/lib/api/UserApi";

interface ChangeAvatarModalProps {
  onClose: () => void;
  onSuccess?: () => void;
}

export default function ChangeAvatarModal({
  onClose,
  onSuccess,
}: ChangeAvatarModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setError(null);

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError(
        "Por favor selecciona un archivo de imagen válido (PNG, JPG, GIF).",
      );
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError("El tamaño máximo permitido es de 2MB.");
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleSubmit = async () => {
    if (!selectedFile) return;

    setLoading(true);
    setError(null);

    try {
      await UserApi.uploadAvatar(selectedFile);
      toast.success("Foto de perfil actualizada correctamente");
      if (onSuccess) onSuccess();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Error al subir la imagen");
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
          <h2 className="text-base font-bold text-text">
            Actualizar foto de perfil
          </h2>
          <button
            onClick={onClose}
            className="text-text-muted hover:text-text transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Error message */}
        {error && (
          <div className="rounded-md bg-danger/10 border border-danger/20 px-4 py-3 text-xs text-danger">
            ⚠️ {error}
          </div>
        )}

        {/* File Input hidden */}
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleFileChange}
          accept="image/png, image/jpeg, image/gif, image/webp"
          className="hidden"
        />

        {/* Preview / Dropzone area */}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="group relative flex flex-col items-center justify-center min-h-[180px] rounded-lg border-2 border-dashed border-border hover:border-accent bg-bg/50 transition-colors cursor-pointer overflow-hidden p-4"
        >
          {previewUrl ? (
            <div className="relative w-32 h-32 rounded-full overflow-hidden border-2 border-accent shadow-md">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Preview Avatar"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity text-xs font-semibold text-white">
                Cambiar
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center gap-2 text-text-muted group-hover:text-accent transition-colors">
              <div className="p-3 rounded-full bg-bg-hover border border-border group-hover:border-accent/40">
                <Upload size={24} />
              </div>
              <p className="text-xs font-medium">
                Haz clic para seleccionar una imagen
              </p>
              <p className="text-[10px] text-text-faint">
                PNG, JPG o GIF. Máximo 2MB.
              </p>
            </div>
          )}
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
            disabled={loading || !selectedFile}
            className="px-5 py-2 rounded-pill bg-accent text-sm font-semibold text-bg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Guardando..." : "Subir Imagen"}
          </button>
        </div>
      </div>
    </div>
  );
}
