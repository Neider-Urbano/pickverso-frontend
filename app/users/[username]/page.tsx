"use client";

// Core
import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";

// Apis
import { Pick } from "@/lib/api/PickApi";
import { Pagination } from "@/lib/api/api";
import { FollowsApi } from "@/lib/api/FollowApi";
import { TipsterApi, ITipsterProfile } from "@/lib/api/TipsterApi";

// Utilities
import { useAuth } from "@/lib/auth-context";

// Components
import Avatar from "@/app/components/Avatar";
import TipsterStatRow from "@/app/components/TipsterStatRow";
import PickCard from "@/app/components/PickCard";

// ── Skeleton ──────────────────────────────────────────────────────────

function ProfileSkeleton() {
  return (
    <div className="animate-pulse">
      {/* Header */}
      <div className="border-b border-border bg-bg-card">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <div className="flex items-start gap-6">
            <div className="w-20 h-20 rounded-full bg-bg-hover flex-shrink-0" />
            <div className="flex-1 space-y-3">
              <div className="h-5 w-40 bg-bg-hover rounded" />
              <div className="h-3 w-64 bg-bg-hover rounded" />
              <div className="flex gap-2 mt-4">
                {[...Array(5)].map((_, i) => (
                  <div key={i} className="w-16 h-10 bg-bg-hover rounded-card" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Picks */}
      <div className="mx-auto max-w-4xl px-4 py-8 space-y-4">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="h-40 rounded-card bg-bg-card border border-border"
          />
        ))}
      </div>
    </div>
  );
}

// ── Botón de follow ───────────────────────────────────────────────────

function FollowButton({
  tipsterId,
  isFollowing,
  onToggle,
}: {
  tipsterId: string;
  isFollowing: boolean;
  onToggle: (following: boolean) => void;
}) {
  const { token, isAuth } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (!token) return;
    setLoading(true);
    try {
      if (isFollowing) {
        await FollowsApi.unfollow(tipsterId);
        onToggle(false);
      } else {
        await FollowsApi.follow(tipsterId);
        onToggle(true);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isAuth) {
    return (
      <Link
        href="/register"
        className="rounded-pill border border-accent px-5 py-2 text-sm font-medium text-accent hover:bg-accent hover:text-bg transition-colors"
      >
        Seguir
      </Link>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className={`
        rounded-pill px-5 py-2 text-sm font-medium transition-colors
        disabled:opacity-50 disabled:cursor-not-allowed
        ${
          isFollowing
            ? "bg-bg-hover border border-border text-text-muted hover:border-danger hover:text-danger"
            : "bg-accent text-bg hover:bg-accent-dim"
        }
      `}
    >
      {loading ? "..." : isFollowing ? "Siguiendo" : "Seguir"}
    </button>
  );
}

// ── Filtros de picks ──────────────────────────────────────────────────

type PickFilter = "all" | "PENDING" | "WON" | "LOST";

const pickFilters: { value: PickFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "PENDING", label: "⏳ Pendientes" },
  { value: "WON", label: "✅ Ganados" },
  { value: "LOST", label: "❌ Perdidos" },
];

// ── Página principal ──────────────────────────────────────────────────

export default function TipsterProfilePage() {
  const { username } = useParams<{ username: string }>();
  const { user: me } = useAuth();

  const [tipster, setTipster] = useState<ITipsterProfile | null>(null);
  const [picks, setPicks] = useState<Pick[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [filter, setFilter] = useState<PickFilter>("all");
  const [isFollowing, setIsFollowing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [picksLoading, setPicksLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  // Cargar perfil
  useEffect(() => {
    setLoading(true);
    setError(null);

    // TipsterApi.profile(username)
    //   .then((res) => {
    //     setTipster(res.data.tipster);
    //     setPicks(res.data.picks.items);
    //     setPagination(res.data.picks.pagination);
    //     setIsFollowing(res.data.tipster.isFollowing);
    //   })
    //   .catch((err) => setError(err.message ?? "Tipster no encontrado"))
    //   .finally(() => setLoading(false));
  }, [username]);

  // Cargar picks con filtro y paginación
  useEffect(() => {
    if (!tipster) return;

    let cancelled = false;

    const loadPicks = async () => {
      try {
        setPicksLoading(true);

        // const res = await TipsterApi.profile(username, {
        //   picksPage: page,
        //   picksLimit: 10,
        // });

        // if (!cancelled) {
        //   setPicks(res.data.picks.items);
        //   setPagination(res.data.picks.pagination);
        // }
      } finally {
        if (!cancelled) {
          setPicksLoading(false);
        }
      }
    };

    loadPicks();

    return () => {
      cancelled = true;
    };
  }, [username, filter, page, tipster]);

  const isOwnProfile = me?.username === username;

  if (loading) return <ProfileSkeleton />;

  if (error || !tipster) {
    return (
      <main className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center space-y-3">
          <span className="text-4xl">🔍</span>
          <p className="text-text-muted">{error ?? "Tipster no encontrado"}</p>
          <Link href="/" className="text-accent hover:underline text-sm">
            Volver al ranking
          </Link>
        </div>
      </main>
    );
  }

  const stats = tipster.stats;

  return (
    <main className="min-h-screen bg-bg">
      {/* ── Header del perfil ──────────────────────────────────────── */}
      <div className="border-b border-border bg-bg-card">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            {/* Avatar */}
            <Avatar
              username={tipster.username}
              avatarUrl={tipster.avatarUrl}
              size="xl"
              showVerified
              isVerified={tipster.isVerified}
            />

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-bold text-text">
                      @{tipster.username}
                    </h1>
                    {tipster.isVerified && (
                      <span className="text-xs font-medium text-accent bg-accent/10 border border-accent/20 px-2 py-0.5 rounded-pill">
                        ✓ Verificado
                      </span>
                    )}
                    {tipster.subscriptionPrice && (
                      <span className="text-xs font-medium text-warn bg-warn/10 border border-warn/20 px-2 py-0.5 rounded-pill">
                        ⭐ Premium · $
                        {tipster.subscriptionPrice.toLocaleString("es-CO")}{" "}
                        COP/mes
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-text-muted mt-1">
                    {tipster.followersCount} seguidores · miembro desde{" "}
                    {new Date(tipster.createdAt).toLocaleDateString("es-CO", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>

                {/* Acciones */}
                <div className="flex items-center gap-3">
                  {isOwnProfile ? (
                    <Link
                      href="/tipsters/me/edit"
                      className="rounded-pill border border-border px-5 py-2 text-sm font-medium text-text-muted hover:border-accent hover:text-accent transition-colors"
                    >
                      Editar perfil
                    </Link>
                  ) : (
                    <FollowButton
                      tipsterId={tipster.id}
                      isFollowing={isFollowing}
                      onToggle={setIsFollowing}
                    />
                  )}
                </div>
              </div>

              {/* Bio */}
              {tipster.bio && (
                <p className="text-sm text-text-muted leading-relaxed mb-4 max-w-lg">
                  {tipster.bio}
                </p>
              )}

              {/* Stats */}
              {stats && (
                <TipsterStatRow
                  yield={Number(stats.yield)}
                  winRate={Number(stats.winRate)}
                  totalPicks={stats.totalPicks}
                  unitsWon={Number(stats.unitsWon)}
                  streak={stats.streak}
                  size="md"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Picks ──────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Filtros */}
        <div className="flex items-center gap-2 mb-6 flex-wrap">
          {pickFilters.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                setFilter(f.value);
                setPage(1);
              }}
              className={`
                px-3 py-1.5 rounded-pill text-xs font-medium transition-colors border
                ${
                  filter === f.value
                    ? "bg-accent text-bg border-accent"
                    : "border-border text-text-muted hover:border-accent hover:text-accent"
                }
              `}
            >
              {f.label}
            </button>
          ))}

          {/* Botón publicar — solo si es el propio tipster */}
          {isOwnProfile && (
            <Link
              href="/picks/new"
              className="ml-auto rounded-pill bg-accent px-4 py-1.5 text-xs font-semibold text-bg hover:bg-accent-dim transition-colors"
            >
              + Publicar pick
            </Link>
          )}
        </div>

        {/* Lista de picks */}
        {picksLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="h-40 rounded-card bg-bg-card border border-border animate-pulse"
              />
            ))}
          </div>
        ) : picks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-4xl">📭</span>
            <p className="text-text-muted text-sm">
              {filter === "all"
                ? "Este tipster aún no ha publicado picks"
                : `No hay picks ${filter === "PENDING" ? "pendientes" : filter === "WON" ? "ganados" : "perdidos"}`}
            </p>
            {isOwnProfile && filter === "all" && (
              <Link
                href="/picks/new"
                className="text-accent hover:underline text-sm font-medium"
              >
                Publicar mi primer pick →
              </Link>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {picks.map((pick) => (
              <PickCard key={pick.id} pick={pick} showTipster={false} />
            ))}
          </div>
        )}

        {/* Paginación */}
        {pagination && pagination.totalPages > 1 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setPage((p) => p - 1)}
              disabled={page === 1}
              className="px-4 py-2 rounded-lg border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              ← Anterior
            </button>
            <span className="text-sm text-text-muted">
              {page} / {pagination.totalPages}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page === pagination.totalPages}
              className="px-4 py-2 rounded-lg border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              Siguiente →
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
