"use client";

// Core
import Link from "next/link";

// Components
import Avatar from "@/app/components/Avatar";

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
    label: "SCHEDULED",
    labelStyle: "border border-border text-text-muted",
    cardBorder: "border-border",
    pulse: false,
  },
  LOCKED: {
    label: "LIVE",
    labelStyle: "bg-accent text-bg",
    cardBorder: "border-accent/30",
    pulse: true,
  },
  WON: {
    label: "WON",
    labelStyle: "bg-accent text-bg",
    cardBorder: "border-accent/30",
    pulse: false,
  },
  LOST: {
    label: "LOST",
    labelStyle: "bg-danger text-white",
    cardBorder: "border-danger/30",
    pulse: false,
  },
  VOID: {
    label: "VOID",
    labelStyle: "border border-border text-text-muted opacity-60",
    cardBorder: "border-border opacity-60",
    pulse: false,
  },
};

// ── Helpers ──────────────────────────────────────────────────────────
function formatCountdown(dateStr: string): string {
  const diff = new Date(dateStr).getTime() - Date.now();
  if (diff <= 0) return "00:00";
  const totalMins = Math.floor(diff / 60000);
  const hours = Math.floor(totalMins / 60);
  const mins = totalMins % 60;
  return `${String(hours).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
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
  const isFinished =
    pick.status === StatusPick.WON || pick.status === StatusPick.LOST;

  return (
    <div
      className={`rounded-card bg-bg-card border ${config.cardBorder} transition-all duration-200 hover:border-border-bright animate-slide-up`}
    >
      {/* ── Header ── */}
      <div className="flex items-start justify-between p-5 pb-4">
        {showTipster && (
          <Link
            href={`/tipsters/${pick.tipster.username}`}
            className="flex items-center gap-3 group"
          >
            <Avatar
              size="sm"
              showVerified
              username={pick.tipster.username}
              avatarUrl={pick.tipster.avatarUrl}
              isVerified={pick.tipster.isVerified}
            />
            <div>
              <span className="text-sm font-bold text-text group-hover:text-accent transition-colors">
                {pick.tipster.username}
              </span>
              <p className="text-[11px] text-text-muted uppercase tracking-wider mt-0.5">
                {pick.sport} Expert
                {pick.tipster.stats?.roi !== undefined && (
                  <>
                    {" "}
                    ·{" "}
                    <span className="text-accent">
                      {Number(pick.tipster.stats.roi).toFixed(0)}% ROI
                    </span>
                  </>
                )}
              </p>
            </div>
          </Link>
        )}

        {/* Status badge */}
        <div className="flex flex-col items-end gap-1 ml-auto">
          <span
            className={`flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 rounded-md ${config.labelStyle}`}
          >
            {config.pulse && (
              <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />
            )}
            {config.label}
          </span>
          {/* Tiempo restante o resultado */}
          {pick.status === StatusPick.LOCKED && pick.lockedAt && (
            <span className="text-[10px] text-text-muted">
              Starts in {formatCountdown(pick.lockedAt)}
            </span>
          )}
          {pick.status === StatusPick.PENDING && pick.matchDate && (
            <span className="text-[10px] text-text-muted">
              Starts in {formatCountdown(pick.matchDate)}
            </span>
          )}
        </div>
      </div>

      {/* ── Match + Prediction ── */}
      <div className="px-5 pb-4 grid grid-cols-[1fr_auto_1fr] gap-4 items-start">
        {/* Match info */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-2">
            {pick.league}
          </p>
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-text-faint w-6">
                {pick.homeTeam.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-sm font-bold text-text">
                {pick.homeTeam}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-bold text-text-faint w-6">
                {pick.awayTeam.slice(0, 2).toUpperCase()}
              </span>
              <span className="text-sm font-bold text-text">
                {pick.awayTeam}
              </span>
            </div>
          </div>
        </div>

        {/* Divider vertical */}
        <div className="w-px bg-border self-stretch" />

        {/* Prediction */}
        <div>
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-2">
            Prediction
          </p>
          <p className="text-sm font-bold text-accent">{pick.pickValue}</p>
          <p className="text-xs text-text-muted mt-0.5">{pick.pickType}</p>
        </div>

        {/* Odds + Stake — solo en picks activos */}
        {!isFinished && (
          <>
            <div className="w-px bg-border self-stretch" />
            <div className="col-span-1">
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Odds
              </p>
              <p className="text-xl font-bold text-text tabular">
                {Number(pick.odds).toFixed(2)}
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mt-2 mb-1">
                Stake
              </p>
              <p className="text-xs font-semibold text-text-muted">
                {pick.stake}/10 Units
              </p>
            </div>
          </>
        )}

        {/* Result + Profit — solo en picks terminados */}
        {isFinished && (
          <>
            <div className="w-px bg-border self-stretch" />
            <div>
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
                Result
              </p>
              <p
                className={`text-xl font-bold tabular ${pick.status === StatusPick.WON ? "text-accent" : "text-danger"}`}
              >
                {/* placeholder resultado — en fase 2 viene del backend */}—
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mt-2 mb-1">
                Profit
              </p>
              <p
                className={`text-sm font-bold tabular ${pick.status === StatusPick.WON ? "text-accent" : "text-danger"}`}
              >
                {pick.status === StatusPick.WON
                  ? calcPotentialProfit(Number(pick.odds), pick.stake)
                  : `-${pick.stake}u`}
              </p>
            </div>
          </>
        )}
      </div>

      {/* ── Análisis ── */}
      {!compact && (
        <>
          {pick.isPremiumLocked ? (
            <div className="mx-5 mb-4 rounded-lg border border-warn/20 bg-warn/5 px-4 py-3 flex items-center gap-2">
              <span className="text-warn">🔐</span>
              <p className="text-xs text-text-muted">
                Análisis exclusivo para suscriptores
              </p>
              <span className="ml-auto text-xs font-semibold text-warn cursor-pointer hover:underline">
                Suscribirse
              </span>
            </div>
          ) : pick.analysis ? (
            <div className="mx-5 mb-4 rounded-lg bg-bg border border-border px-4 py-3">
              <p className="text-[11px] font-bold uppercase tracking-wider text-text-muted mb-2 flex items-center gap-1.5">
                <span>📊</span> Analysis Highlights
              </p>
              <p className="text-xs text-text-muted leading-relaxed italic">
                {`"${pick.analysis}"`}
              </p>
            </div>
          ) : null}
        </>
      )}

      {/* ── Footer ── */}
      <div className="flex items-center justify-between px-5 py-3 border-t border-border">
        {/* Likes y comentarios — decorativos por ahora */}
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors">
            <span className="text-sm">👍</span>
            <span className="text-xs font-medium">1</span>
          </button>
          <button className="flex items-center gap-1.5 text-text-muted hover:text-accent transition-colors">
            <span className="text-sm">💬</span>
            <span className="text-xs font-medium">2</span>
          </button>
        </div>

        <button className="px-4 py-2 rounded-pill border border-border text-xs font-bold text-text-muted hover:border-accent hover:text-accent transition-colors">
          FOLLOW PICK
        </button>
      </div>
    </div>
  );
}
