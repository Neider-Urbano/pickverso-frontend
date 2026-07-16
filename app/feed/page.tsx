"use client";

// Api
import { Pick } from "@/lib/api/PickApi";
import { Pagination } from "@/lib/api/api";
import { FollowsApi } from "@/lib/api/FollowApi";
import { ITipsterProfile } from "@/lib/api/TipsterApi";

// Core
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

// Utilities
import { useAuth } from "@/lib/auth-context";

// Components
import Avatar from "../components/Avatar";
import PickCard from "../components/PickCard";

// ── Skeleton ──────────────────────────────────────────────────────────

function FeedSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[...Array(4)].map((_, i) => (
        <div
          key={i}
          className="h-44 rounded-card bg-bg-card border border-border"
        />
      ))}
    </div>
  );
}

// ── Card de tipster seguido ───────────────────────────────────────────

function FollowingCard({ tipster }: { tipster: ITipsterProfile }) {
  return (
    <Link
      href={`/tipsters/${tipster.username}`}
      className="flex items-center gap-3 p-3 rounded-card bg-bg-card border border-border hover:border-border-bright transition-colors group"
    >
      <Avatar
        username={tipster.username}
        avatarUrl={tipster.avatarUrl}
        size="md"
        showVerified
        isVerified={tipster.isVerified}
      />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text group-hover:text-accent transition-colors truncate">
          @{tipster.username}
        </p>
        {tipster.stats && (
          <p className="text-xs text-text-muted tabular">
            Yield:{" "}
            <span
              className={
                Number(tipster.stats.yield) >= 0 ? "text-accent" : "text-danger"
              }
            >
              {Number(tipster.stats.yield) >= 0 ? "+" : ""}
              {Number(tipster.stats.yield).toFixed(1)}%
            </span>
            {" · "}
            {tipster.stats.totalPicks} picks
          </p>
        )}
      </div>
      <svg
        className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </Link>
  );
}

// ── Filtros ───────────────────────────────────────────────────────────

type FeedFilter = "all" | "PENDING" | "WON" | "LOST";

const feedFilters: { value: FeedFilter; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "PENDING", label: "⏳ Pendientes" },
  { value: "WON", label: "✅ Ganados" },
  { value: "LOST", label: "❌ Perdidos" },
];

// ── Página principal ──────────────────────────────────────────────────

export default function FeedPage() {
  const router = useRouter();
  const { token, isAuth, loading: authLoading } = useAuth();

  const [tipsters, setTipsters] = useState<ITipsterProfile[]>([]);
  const [picks, setPicks] = useState<Pick[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [filter, setFilter] = useState<FeedFilter>("all");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [picksLoading, setPicksLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Redirigir si no está autenticado
  useEffect(() => {
    if (!authLoading && !isAuth) {
      router.push("/login");
    }
  }, [authLoading, isAuth]);

  // Carga inicial — tipsters que sigo + feed
  useEffect(() => {
    if (!token) return;
    setLoading(true);
    setError(null);

    FollowsApi.feed()
      .then((res) => {
        setTipsters(res.data.tipsters ?? []);
        setPicks(res.data.feed?.items ?? []);
        setPagination(res.data.feed?.pagination ?? null);
      })
      .catch((err) => setError(err.message ?? "Error cargando el feed"))
      .finally(() => setLoading(false));
  }, [token]);

  // Recargar picks al cambiar filtro o página
  useEffect(() => {
    if (!token || loading) return;
    setPicksLoading(true);

    const params = new URLSearchParams({ view: "feed", page: String(page) });
    if (filter !== "all") params.set("status", filter);

    fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/follows?${params}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((res) => {
        setPicks(res.data.feed?.items ?? []);
        setPagination(res.data.feed?.pagination ?? null);
      })
      .catch(console.error)
      .finally(() => setPicksLoading(false));
  }, [filter, page]);

  // Loading de auth
  if (authLoading) return null;

  return (
    <main className="min-h-screen bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* ── Columna izquierda — tipsters que sigo ──────────────── */}
          <div className="lg:col-span-1">
            <div className="sticky top-24">
              <h2 className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-4">
                Tipsters que sigo
              </h2>

              {loading ? (
                <div className="space-y-3 animate-pulse">
                  {[...Array(4)].map((_, i) => (
                    <div
                      key={i}
                      className="h-16 rounded-card bg-bg-card border border-border"
                    />
                  ))}
                </div>
              ) : tipsters.length === 0 ? (
                <div className="rounded-card bg-bg-card border border-border p-6 text-center space-y-3">
                  <span className="text-3xl block">👥</span>
                  <p className="text-sm text-text-muted">
                    Aún no sigues a ningún tipster
                  </p>
                  <Link
                    href="/ranking"
                    className="inline-block text-sm text-accent hover:underline font-medium"
                  >
                    Ver el ranking →
                  </Link>
                </div>
              ) : (
                <div className="space-y-2">
                  {tipsters.map((tipster) => (
                    <FollowingCard key={tipster.id} tipster={tipster} />
                  ))}
                  <Link
                    href="/"
                    className="block text-center text-xs text-accent hover:underline mt-3 font-medium"
                  >
                    Descubrir más tipsters →
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* ── Columna derecha — feed de picks ────────────────────── */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
              <div>
                <h1 className="text-xl font-bold text-text">Mi feed</h1>
                <p className="text-sm text-text-muted">
                  Picks de los tipsters que sigues
                </p>
              </div>

              {/* Filtros */}
              <div className="flex items-center gap-2 flex-wrap">
                {feedFilters.map((f) => (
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
              </div>
            </div>

            {/* Contenido */}
            {loading ? (
              <FeedSkeleton />
            ) : error ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <span className="text-3xl">⚠️</span>
                <p className="text-text-muted text-sm">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="text-xs text-accent hover:underline"
                >
                  Reintentar
                </button>
              </div>
            ) : tipsters.length === 0 ? (
              // Sin follows — CTA para descubrir tipsters
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                <span className="text-5xl">⭐</span>
                <h3 className="text-lg font-semibold text-text">
                  Tu feed está vacío
                </h3>
                <p className="text-text-muted text-sm max-w-sm">
                  Sigue tipsters verificados para ver sus pronósticos aquí en
                  tiempo real
                </p>
                <Link
                  href="/tipsters"
                  className="rounded-pill bg-accent px-6 py-2.5 text-sm font-semibold text-bg hover:bg-accent-dim transition-colors"
                >
                  Descubrir tipsters
                </Link>
              </div>
            ) : picksLoading ? (
              <FeedSkeleton />
            ) : picks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <span className="text-3xl">📭</span>
                <p className="text-text-muted text-sm">
                  {filter === "all"
                    ? "Los tipsters que sigues aún no han publicado picks"
                    : "No hay picks con ese filtro"}
                </p>
                {filter !== "all" && (
                  <button
                    onClick={() => setFilter("all")}
                    className="text-xs text-accent hover:underline"
                  >
                    Ver todos los picks
                  </button>
                )}
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {picks.map((pick) => (
                    <PickCard key={pick.id} pick={pick} showTipster={true} />
                  ))}
                </div>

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
                    <span className="text-sm text-text-muted tabular">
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
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
