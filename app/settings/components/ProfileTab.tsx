'use client';

// Core
import { toast } from 'sonner';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Context
import { useAuth } from '@/lib/auth-context';

// Components
import ChangeAvatarModal from './ChangeAvatarModal';
import ChangePasswordModal from './ChangePasswordModal';
import ConfirmDialog from '@/app/components/ConfirmDialog';

// Api
import { UpdateProfileUser, UserApi } from '@/lib/api/UserApi';

interface ProfileTabProps {
  isTipster: boolean;
}

export default function ProfileTab({ isTipster }: ProfileTabProps) {
  const router = useRouter();
  const { user, refreshUser, logout } = useAuth();

  const [loading, setLoading] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [showAvatarModal, setShowAvatarModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [showThankYouModal, setShowThankYouModal] = useState(false);

  const [form, setForm] = useState<UpdateProfileUser>({
    bio: '',
    username: '',
    subscriptionPrice: undefined,
  });

  const handleSave = async () => {
    setLoading(true);

    try {
      await UserApi.update(form);

      toast.success('Perfil actualizado');
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'No se logro actualizar tu perfil');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteAccount = async () => {
    setLoading(true);

    try {
      await UserApi.accountInactive();
      toast.success('Tu cuenta fue desactivada exitosamente');

      setShowThankYouModal(true);
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : 'No se logro desactivar tu cuenta');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setForm({
      bio: user?.bio || '',
      username: user?.username ?? '',
      subscriptionPrice: user?.subscriptionPrice,
    });
  }, [user]);

  return (
    <>
      {showPasswordModal && <ChangePasswordModal onClose={() => setShowPasswordModal(false)} />}

      {showAvatarModal && (
        <ChangeAvatarModal
          onClose={() => setShowAvatarModal(false)}
          onSuccess={() => {
            if (refreshUser) refreshUser();
          }}
        />
      )}

      {/* ── Profile picture ── */}
      <div className="rounded-card bg-bg-card border border-border p-6 flex flex-col gap-5">
        <div className="flex items-center gap-4">
          {/* Renderizado de Avatar */}
          <div className="w-16 h-16 rounded-full bg-bg-hover border border-border flex items-center justify-center shrink-0 overflow-hidden relative">
            {user?.avatarUrl ? (
              <Image
                fill
                src={user.avatarUrl}
                className="object-cover"
                alt={user.username || 'Avatar'}
              />
            ) : user?.username ? (
              <span className="text-xl font-bold text-accent uppercase">{user.username[0]}</span>
            ) : (
              <span className="text-2xl">👤</span>
            )}
          </div>

          <div className="flex flex-col gap-1">
            <p className="text-sm font-semibold text-text">Profile Picture</p>
            <p className="text-[11px] text-text-muted">PNG, JPG or GIF. Max size 2MB.</p>
            <div className="flex items-center gap-2 mt-1">
              <button
                onClick={() => setShowAvatarModal(true)} // 👈 Dispara el modal
                className="px-3 py-1.5 rounded-lg bg-bg-hover border border-border text-xs font-medium text-text hover:border-accent hover:text-accent transition-colors"
              >
                Upload New Photo
              </button>
            </div>
          </div>
        </div>

        {/* Username + Email */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Username
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-text-faint text-sm">@</span>
              <input
                type="text"
                value={form.username}
                onChange={(e) => setForm((f) => ({ ...f, username: e.target.value }))}
                className="w-full rounded-lg bg-bg border border-border pl-7 pr-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
              Email Address
            </label>
            <div className="relative flex items-center">
              <input
                type="email"
                value={user?.email ?? ''}
                disabled
                className="w-full rounded-lg bg-bg border border-border px-4 pr-20 py-2.5 text-sm text-text-muted h-[44px] cursor-not-allowed"
              />
              <span className="absolute right-3 text-[11px] font-semibold text-accent bg-accent/10 px-2 py-0.5 rounded-pill">
                ✓ verified
              </span>
            </div>
          </div>
        </div>

        {/* Password */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Password
          </label>
          <div className="flex items-center justify-between rounded-lg bg-bg border border-border px-4 h-[44px]">
            <span className="text-sm text-text-muted tracking-widest">••••••••••••</span>
            <button
              onClick={() => setShowPasswordModal(true)}
              className="text-xs font-semibold text-accent hover:underline transition-colors"
            >
              Change Password
            </button>
          </div>
        </div>

        {/* Tipster Monetization — solo Tipster */}
        {isTipster && (
          <div className="flex flex-col gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-accent text-base">⭐</span>
              <p className="text-sm font-bold text-accent">Tipster Monetization</p>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
                Monthly Subscription Price
              </label>
              <div className="relative flex items-center">
                <span className="absolute left-3 text-text-faint text-sm font-medium">$</span>
                <input
                  min={0}
                  step={0.01}
                  type="number"
                  placeholder="49.99"
                  value={form.subscriptionPrice ?? ''}
                  className="w-full rounded-lg bg-bg border border-border pl-7 pr-4 py-2.5 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors h-[44px]"
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      subscriptionPrice: e.target.value ? Number(e.target.value) : undefined,
                    }))
                  }
                />
              </div>
              <p className="text-[11px] text-text-faint">
                Recommended based on your 72% win rate: $36.00 – $60.00
              </p>
            </div>
          </div>
        )}

        {/* Bio */}
        <div className="flex flex-col gap-1.5">
          <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
            Bio / Strategy Description
          </label>
          <textarea
            rows={4}
            placeholder="Tell bettors about your strategy..."
            value={form.bio}
            onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
            className="w-full rounded-lg bg-bg border border-border px-4 py-3 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent transition-colors resize-none"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-3 pt-1">
          <button
            onClick={() =>
              setForm({
                bio: '',
                username: user?.username ?? '',
                subscriptionPrice: undefined,
              })
            }
            className="px-5 py-2 rounded-pill border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={loading}
            className="px-5 py-2 rounded-pill bg-accent text-sm font-semibold text-bg hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </div>

      {/* ── Delete account ── */}
      <div className="rounded-card bg-bg-card border border-danger/20 p-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-danger">Delete Account</p>
          <p className="text-xs text-text-muted mt-0.5">
            Permanently remove your account and all betting history from PickVerso.
          </p>
        </div>
        <button
          disabled={loading}
          onClick={() => setShowDeleteModal(true)}
          className="shrink-0 px-4 py-2 rounded-pill bg-danger text-xs font-bold text-white hover:opacity-90 transition-opacity cursor-pointer"
        >
          Delete
        </button>
      </div>

      <ConfirmDialog
        loading={loading}
        title="Eliminar cuenta"
        confirmLabel="Eliminar"
        isOpen={showDeleteModal}
        onClose={() => setShowDeleteModal(false)}
        message="¿Estás seguro de que deseas eliminar tu cuenta? Esta acción no se puede deshacer."
        onConfirm={() => {
          setShowDeleteModal(false);
          handleDeleteAccount();
        }}
      />

      <ConfirmDialog
        title="¡Gracias por confiar en PickVerso!"
        confirmLabel="Volver al inicio"
        confirmClassName="bg-accent text-bg hover:opacity-90"
        isOpen={showThankYouModal}
        onClose={() => {
          setShowThankYouModal(false);
          logout();
          router.push('/');
        }}
        message="Tu cuenta ha sido desactivada. Esperamos volver a verte pronto."
        onConfirm={() => {
          setShowThankYouModal(false);
          logout();
          router.push('/');
        }}
      />
    </>
  );
}
