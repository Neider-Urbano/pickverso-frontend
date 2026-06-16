"use client";

import Link from "next/link";
import Avatar from "../Avatar";
import StatRow from "../StatRow";
import { useEffect, useState } from "react";
import { TipsterApi, TipsterRanking } from "@/lib/api/TipsterApi";

type OrderBy = "yield" | "winRate" | "totalPicks" | "unitsWon";

const orderOptions: { value: OrderBy; label: string }[] = [
  { value: "yield", label: "Yield" },
  { value: "winRate", label: "Win rate" },
  { value: "unitsWon", label: "Unidades" },
  { value: "totalPicks", label: "Picks" },
];

// ── Skeleton loader ───────────────────────────────────────────────────
function TipsterRowSkeleton() {
  return (
    <div className="flex items-center gap-4 p-4 animate-pulse">
      <div className="w-6 h-4 bg-bg-hover rounded" />
      <div className="w-9 h-9 rounded-full bg-bg-hover" />
      <div className="flex-1 space-y-2">
        <div className="h-3 w-32 bg-bg-hover rounded" />
        <div className="h-3 w-48 bg-bg-hover rounded" />
      </div>
      <div className="hidden md:flex gap-2">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="w-16 h-10 bg-bg-hover rounded-card" />
        ))}
      </div>
    </div>
  );
}

// ── Fila de un tipster ────────────────────────────────────────────────
function TipsterRow({
  tipster,
  highlight,
}: {
  tipster: TipsterRanking;
  highlight?: boolean;
}) {
  const yieldVal = Number(tipster.yield);

  return (
    <Link
      href={`/tipsters/${tipster.user.username}`}
      className={`
        flex items-center gap-4 p-4 border-b border-border
        hover:bg-bg-hover transition-colors group
        ${highlight ? "bg-accent/5" : ""}
      `}
    >
      {/* Posición */}
      <div className="w-6 flex-shrink-0 text-center">
        {tipster.rank <= 3 ? (
          <span className="text-lg">
            {tipster.rank === 1 ? "🥇" : tipster.rank === 2 ? "🥈" : "🥉"}
          </span>
        ) : (
          <span className="text-sm font-bold text-text-muted tabular">
            {tipster.rank}
          </span>
        )}
      </div>

      {/* Avatar + nombre */}
      <Avatar
        size="md"
        showVerified
        username={tipster.user.username}
        avatarUrl={tipster.user.avatarUrl}
        isVerified={tipster.user.isVerified}
      />

      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-text group-hover:text-accent transition-colors truncate">
          @{tipster.user.username}
        </p>
        {tipster.user.bio && (
          <p className="text-xs text-text-muted truncate max-w-xs">
            {tipster.user.bio}
          </p>
        )}
      </div>

      {/* Stats — desktop */}
      <div className="hidden md:block">
        <StatRow
          yield={yieldVal}
          winRate={Number(tipster.winRate)}
          totalPicks={tipster.totalPicks}
          unitsWon={Number(tipster.unitsWon)}
          streak={tipster.streak}
          size="sm"
        />
      </div>

      {/* Yield — mobile (solo el más importante) */}
      <div className="md:hidden text-right flex-shrink-0">
        <p className="text-xs text-text-muted">Yield</p>
        <p
          className={`text-base font-bold tabular ${yieldVal >= 0 ? "text-accent" : "text-danger"}`}
        >
          {yieldVal >= 0 ? "+" : ""}
          {yieldVal.toFixed(1)}%
        </p>
      </div>

      <svg
        className="w-4 h-4 text-text-muted group-hover:text-accent transition-colors flex-shrink-0 hidden md:block"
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

// ── Componente principal ──────────────────────────────────────────────
export default function RankingSection() {
  const [tipsters, setTipsters] = useState<TipsterRanking[]>([]);
  const [orderBy, setOrderBy] = useState<OrderBy>("yield");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    const loadRanking = async () => {
      try {
        setLoading(true);
        setError(null);

        const res = await TipsterApi.ranking({
          orderBy,
          page: 1,
        });

        if (!cancelled) {
          setTipsters(res.data.tipsters);
        }
      } catch (err: unknown) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Error cargando el ranking",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadRanking();

    return () => {
      cancelled = true;
    };
  }, [orderBy]);

  return (
    <section id="ranking" className="mx-auto max-w-6xl px-4 py-16">
      {/* Header de la sección */}
      <div className="flex flex-col gap-4 mb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-text mb-1">
            Ranking de tipsters
          </h2>
          <p className="text-text-muted text-sm">
            Estadísticas verificadas en tiempo real — mínimo 10 picks
          </p>
        </div>

        {/* Selector de ordenamiento */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-text-muted">Ordenar por:</span>
          {orderOptions.map((opt) => (
            <button
              key={opt.value}
              onClick={() => setOrderBy(opt.value)}
              className={`
                px-3 py-1.5 rounded-pill text-xs font-medium transition-colors border
                ${
                  orderBy === opt.value
                    ? "bg-accent text-bg border-accent"
                    : "border-border text-text-muted hover:border-accent hover:text-accent"
                }
              `}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* Tabla */}
      <div className="rounded-card border border-border bg-bg-card overflow-hidden">
        {/* Header de columnas — solo desktop */}
        <div className="hidden md:flex items-center gap-4 px-4 py-3 border-b border-border bg-bg">
          <div className="w-6" />
          <div className="w-9" />
          <div className="flex-1">
            <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
              Tipster
            </span>
          </div>
          <div className="flex gap-2 pr-8">
            {["Yield", "Win rate", "Unidades", "Picks", "Racha"].map((col) => (
              <div key={col} className="w-16 text-center">
                <span className="text-xs font-medium text-text-muted uppercase tracking-wider">
                  {col}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Contenido */}
        {loading ? (
          <div className="divide-y divide-border">
            {[...Array(8)].map((_, i) => (
              <TipsterRowSkeleton key={i} />
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-3xl">⚠️</span>
            <p className="text-text-muted text-sm">{error}</p>
            <button
              onClick={() => setOrderBy(orderBy)}
              className="text-xs text-accent hover:underline"
            >
              Reintentar
            </button>
          </div>
        ) : tipsters.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-3xl">📊</span>
            <p className="text-text-muted text-sm">
              Aún no hay tipsters con suficientes picks verificados
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {tipsters.map((tipster) => (
              <TipsterRow
                key={tipster.user.id}
                tipster={tipster}
                highlight={tipster.rank === 1}
              />
            ))}
          </div>
        )}

        {/* Footer con link al ranking completo */}
        {!loading && !error && tipsters.length > 0 && (
          <div className="px-4 py-3 border-t border-border bg-bg text-center">
            <Link
              href="/ranking"
              className="text-sm text-accent hover:underline font-medium"
            >
              Ver ranking completo →
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
