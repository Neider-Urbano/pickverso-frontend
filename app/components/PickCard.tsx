"use client";

// Core
import Link from "next/link";

// Components
import Avatar from "./Avatar";

// Api
import { Pick, StatusPick } from "@/lib/api/PickApi";

interface PickCardProps {
  pick: Pick;
  showTipster?: boolean; // false en el perfil del tipster (ya sabemos quién es)
  compact?: boolean; // versión reducida para el feed
}

// ── Configuración visual por estado ─────────────────────────────────

const statusConfig = {
  PENDING: {
    label: "Pendiente",
    labelStyle: "bg-warn/10 text-warn border border-warn/20",
    cardBorder: "border-border",
    icon: "⏳",
  },
  LOCKED: {
    label: "En curso",
    labelStyle: "bg-text-muted/10 text-text-muted border border-text-muted/20",
    cardBorder: "border-border",
    icon: "🔒",
  },
  WON: {
    label: "Ganado",
    labelStyle: "bg-accent/10 text-accent border border-accent/20",
    cardBorder: "border-accent/30",
    icon: "✅",
  },
  LOST: {
    label: "Perdido",
    labelStyle: "bg-danger/10 text-danger border border-danger/20",
    cardBorder: "border-danger/30",
    icon: "❌",
  },
  VOID: {
    label: "Nulo",
    labelStyle: "bg-text-faint/10 text-text-muted border border-text-faint/20",
    cardBorder: "border-border opacity-60",
    icon: "🚫",
  },
};

// ── Helpers ──────────────────────────────────────────────────────────

function formatMatchDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("es-CO", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Bogota",
  });
}

function formatPublishedAt(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(mins / 60);
  const days = Math.floor(hours / 24);

  if (mins < 60) return `hace ${mins}m`;
  if (hours < 24) return `hace ${hours}h`;
  return `hace ${days}d`;
}

// Ganancia potencial si el pick gana
function calcPotentialProfit(odds: number, stake: number): string {
  const profit = stake * (odds - 1);
  return `+${profit.toFixed(1)}u`;
}

export default function PickCard({
  pick,
  showTipster = true,
  compact = false,
}: PickCardProps) {
  const config = statusConfig[pick.status];

  return (
    <div
      className={`
        rounded-card bg-bg-card border ${config.cardBorder}
        transition-all duration-200 hover:border-border-bright hover:shadow-card-hover
        animate-slide-up
      `}
    >
      {/* ── Header ───────────────────────────────────────────────── */}
      <div className="flex items-start justify-between p-4 pb-3">
        {/* Tipster (opcional) */}
        {showTipster && (
          <Link
            href={`/tipsters/${pick.tipster.username}`}
            className="flex items-center gap-2.5 group"
          >
            <Avatar
              username={pick.tipster.username}
              avatarUrl={pick.tipster.avatarUrl}
              size="sm"
            />
            <div>
              <span className="text-sm font-medium text-text group-hover:text-accent transition-colors">
                @{pick.tipster.username}
              </span>
              {pick.tipster.stats?.yield !== undefined && (
                <p className="text-xs text-text-muted tabular">
                  Yield:{" "}
                  <span className="text-accent">
                    +{Number(pick.tipster.stats.yield).toFixed(1)}%
                  </span>
                </p>
              )}
            </div>
          </Link>
        )}

        {/* Status badge */}
        <div className="flex items-center gap-2 ml-auto">
          <span
            className={`text-xs font-medium px-2.5 py-1 rounded-pill ${config.labelStyle}`}
          >
            {config.icon} {config.label}
          </span>
        </div>
      </div>

      {/* ── Partido ──────────────────────────────────────────────── */}
      <div className="px-4 pb-3">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-text-muted font-medium uppercase tracking-wide">
            {pick.league}
          </span>
          <span className="text-xs text-text-muted">
            {formatMatchDate(pick.matchDate)}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-semibold text-text flex-1 text-right">
            {pick.homeTeam}
          </span>
          <span className="text-xs font-bold text-text-muted bg-bg px-2 py-0.5 rounded border border-border">
            VS
          </span>
          <span className="text-sm font-semibold text-text flex-1">
            {pick.awayTeam}
          </span>
        </div>
      </div>

      {/* ── Pronóstico ───────────────────────────────────────────── */}
      <div className="mx-4 mb-3 rounded-lg bg-bg border border-border p-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          {/* Tipo y valor */}
          <div>
            <p className="text-xs text-text-muted mb-0.5">{pick.pickType}</p>
            <p className="text-base font-bold text-text">{pick.pickValue}</p>
          </div>

          {/* Cuota */}
          <div className="text-center">
            <p className="text-xs text-text-muted mb-0.5">Cuota</p>
            <p className="text-base font-bold text-warn tabular">
              {Number(pick.odds).toFixed(2)}
            </p>
          </div>

          {/* Stake */}
          <div className="text-center">
            <p className="text-xs text-text-muted mb-0.5">Stake</p>
            <p className="text-base font-bold text-text tabular">
              {pick.stake}u
            </p>
          </div>

          {/* Ganancia potencial o resultado */}
          <div className="text-right">
            {pick.status === StatusPick.WON && (
              <>
                <p className="text-xs text-text-muted mb-0.5">Ganancia</p>
                <p className="text-base font-bold text-accent tabular">
                  {calcPotentialProfit(Number(pick.odds), pick.stake)}
                </p>
              </>
            )}
            {pick.status === StatusPick.LOST && (
              <>
                <p className="text-xs text-text-muted mb-0.5">Pérdida</p>
                <p className="text-base font-bold text-danger tabular">
                  -{pick.stake}u
                </p>
              </>
            )}
            {(pick.status === StatusPick.PENDING ||
              pick.status === StatusPick.LOCKED) && (
              <>
                <p className="text-xs text-text-muted mb-0.5">Potencial</p>
                <p className="text-base font-bold text-text-muted tabular">
                  {calcPotentialProfit(Number(pick.odds), pick.stake)}
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* ── Análisis ─────────────────────────────────────────────── */}
      {!compact && (
        <>
          {pick.isPremiumLocked ? (
            <div className="mx-4 mb-3 rounded-lg border border-warn/20 bg-warn/5 px-3 py-2.5 flex items-center gap-2">
              <span className="text-warn text-sm">🔐</span>
              <p className="text-xs text-text-muted">
                Análisis exclusivo para suscriptores
              </p>
              <span className="ml-auto text-xs font-semibold text-warn cursor-pointer hover:underline">
                Suscribirse
              </span>
            </div>
          ) : pick.analysis ? (
            <div className="mx-4 mb-3 rounded-lg bg-bg border border-border px-3 py-2.5">
              <p className="text-xs text-text-muted mb-1 font-medium uppercase tracking-wide">
                Análisis
              </p>
              <p className="text-sm text-text leading-relaxed">
                {pick.analysis}
              </p>
            </div>
          ) : null}
        </>
      )}

      {/* ── Footer ───────────────────────────────────────────────── */}
      <div className="flex items-center justify-between px-4 py-2.5 border-t border-border">
        <span className="text-xs text-text-muted">
          Publicado {formatPublishedAt(pick.publishedAt)}
        </span>

        {/* Premium badge */}
        {pick.isPremium && (
          <span className="text-xs font-medium text-warn bg-warn/10 border border-warn/20 px-2 py-0.5 rounded-pill">
            ⭐ Premium
          </span>
        )}
      </div>
    </div>
  );
}
