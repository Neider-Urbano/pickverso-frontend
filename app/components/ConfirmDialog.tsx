'use client';

// Core
import { useEffect } from 'react';

interface ConfirmDialogProps {
  title: string;
  isOpen: boolean;
  message: string;
  loading?: boolean;
  cancelLabel?: string;
  confirmLabel?: string;
  confirmClassName?: string;
  onClose: () => void;
  onConfirm: () => void;
}

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  loading = false,
  cancelLabel = 'Cancelar',
  confirmLabel = 'Confirmar',
  confirmClassName,
  onClose,
  onConfirm,
}: ConfirmDialogProps) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-bg-card border border-border rounded-card p-6 w-full max-w-sm mx-4 shadow-2xl">
        <h3 className="text-base font-bold text-text mb-2">{title}</h3>
        <p className="text-sm text-text-muted mb-5">{message}</p>
        <div className="flex items-center justify-end gap-2">
          <button
            onClick={onClose}
            disabled={loading}
            className="cursor-pointer px-4 py-2 rounded-pill border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors disabled:opacity-50"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className={`cursor-pointer px-4 py-2 rounded-pill text-sm font-bold text-white hover:opacity-90 transition-opacity disabled:opacity-50 ${
              confirmClassName ?? 'bg-danger hover:opacity-90'
            }`}
          >
            {loading ? 'Procesando...' : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
