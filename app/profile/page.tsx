"use client";

// Core
import { toast } from "sonner";
import { useEffect, useState } from "react";

// Apis
import { UserApi, UserProfile } from "@/lib/api/UserApi";

// Utilities
import { useAuth } from "@/lib/auth-context";

// Components
import EmptyState from "../components/EmptyState";
import BettorProfile from "./components/BettorProfile";
import LoadingScreen from "../components/LoadingScreen";
import TipsterProfile from "./components/TipsterProfile";

export default function ProfilePage() {
  const { user, isTipster } = useAuth();

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    if (user?.id) {
      setLoading(true);

      UserApi.profile(user.id)
        .then((res) => {
          setProfile(res.data.profile);
        })
        .catch((err) => toast.error(err.message ?? "Usuario no encontrado"))
        .finally(() => setLoading(false));
    }
  }, [user]);

  if (loading) {
    return <LoadingScreen text="Cargando perfil..." />;
  } else if (!user || !profile) {
    return (
      <EmptyState
        href="/"
        icon="⚠️"
        hrefLabel="Volver al inicio"
        title="No se pudo cargar el perfil"
      />
    );
  }

  return isTipster ? (
    <TipsterProfile profile={profile} />
  ) : (
    <BettorProfile profile={profile} />
  );
}
