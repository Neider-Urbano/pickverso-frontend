"use client";

import Link from "next/link";
import Avatar from "@/app/components/Avatar";
import TipsterMiniChart from "./TipsterMiniChart";
import { TipsterListItem } from "@/lib/api/TipsterApi";

const BADGE_MAP: Record<string, { label: string; className: string }> = {
  RISING_STAR: {
    label: "Rising Star",
    className: "text-warn",
  },
  RELIABILITY: {
    label: "% Reliability",
    className: "text-accent",
  },
  TOP_5_GLOBAL: {
    label: "Top 5% Global",
    className: "text-accent",
  },
  TOP_1_GLOBAL: {
    label: "Top 1% Global",
    className: "text-accent",
  },
};

interface Props {
  tipster: TipsterListItem;
}

export default function TipsterCard({ tipster }: Props) {
  const badge = tipster.badge ? BADGE_MAP[tipster.badge] : null;
  const badgeLabel =
    tipster.badge === "RELIABILITY"
      ? `${tipster.stats.winRate.toFixed(0)}% Reliability`
      : badge?.label;

  return (
    <div className="rounded-card bg-bg-card border border-border flex flex-col overflow-hidden hover:border-border-bright transition-colors">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pt-5 pb-3">
        <div className="flex items-center gap-3">
          <Avatar
            username={tipster.username}
            avatarUrl={tipster.avatarUrl}
            size="md"
            showVerified
            isVerified={tipster.isVerified}
          />
          <div>
            <p className="text-sm font-bold text-text">{tipster.username}</p>
            <div className="flex items-center gap-1.5 flex-wrap mt-0.5">
              <span className="text-xs text-text-muted">Soccer Pro</span>
              {badge && (
                <>
                  <span className="text-text-faint text-xs">·</span>
                  <span className={`text-xs font-semibold ${badge.className}`}>
                    {badgeLabel}
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Bookmark */}
        <button className="text-text-muted hover:text-accent transition-colors">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" />
          </svg>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-px bg-border mx-5 rounded-lg overflow-hidden">
        <div className="bg-bg-card px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
            Yield
          </p>
          <p className="text-xl font-bold text-accent">
            +{tipster.stats.yield.toFixed(1)}%
          </p>
        </div>
        <div className="bg-bg-card px-4 py-3">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted mb-1">
            Win Rate
          </p>
          <p className="text-xl font-bold text-text">
            {tipster.stats.winRate.toFixed(1)}%
          </p>
        </div>
      </div>

      {/* Picks today + Total profit */}
      <div className="px-5 pt-3 pb-1 flex flex-col gap-0.5">
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Picks Today
          </span>
          <span className="text-xs font-semibold text-text">
            {tipster.picksToday}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Total Profit
          </span>
          <span className="text-xs font-semibold text-accent">
            +{tipster.stats.unitsWon.toFixed(0)} Units
          </span>
        </div>
      </div>

      {/* Mini chart */}
      <div className="px-5 py-2">
        <TipsterMiniChart />
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 gap-px bg-border border-t border-border">
        <Link
          href={`/tipsters/${tipster.username}`}
          className="px-4 py-3 text-xs font-semibold text-text-muted hover:text-text text-center transition-colors bg-bg-card"
        >
          View Profile
        </Link>
        <button className="px-4 py-3 text-xs font-semibold text-bg bg-accent hover:opacity-90 transition-opacity">
          Follow
        </button>
      </div>
    </div>
  );
}
