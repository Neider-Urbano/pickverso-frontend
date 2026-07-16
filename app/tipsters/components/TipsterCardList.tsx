"use client";

import Link from "next/link";
import Avatar from "@/app/components/Avatar";
import { TipsterListItem } from "@/lib/api/TipsterApi";

interface Props {
  tipster: TipsterListItem;
}

export default function TipsterCardList({ tipster }: Props) {
  return (
    <div className="rounded-card bg-bg-card border border-border flex items-center gap-4 px-5 py-4 hover:border-border-bright transition-colors">
      <Avatar
        username={tipster.username}
        avatarUrl={tipster.avatarUrl}
        size="md"
        showVerified
        isVerified={tipster.isVerified}
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-text">{tipster.username}</p>
        {tipster.bio && (
          <p className="text-xs text-text-muted truncate mt-0.5 max-w-xs">
            {tipster.bio}
          </p>
        )}
      </div>

      {/* Stats inline */}
      <div className="hidden md:flex items-center gap-6 shrink-0">
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Yield
          </p>
          <p className="text-sm font-bold text-accent">
            +{tipster.stats.yield.toFixed(1)}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Win Rate
          </p>
          <p className="text-sm font-bold text-text">
            {tipster.stats.winRate.toFixed(1)}%
          </p>
        </div>
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Picks
          </p>
          <p className="text-sm font-bold text-text">
            {tipster.stats.totalPicks}
          </p>
        </div>
        <div className="text-center">
          <p className="text-[10px] font-bold uppercase tracking-wider text-text-muted">
            Units
          </p>
          <p className="text-sm font-bold text-accent">
            +{tipster.stats.unitsWon.toFixed(0)}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <Link
          href={`/tipsters/${tipster.username}`}
          className="px-4 py-2 rounded-pill border border-border text-xs font-semibold text-text-muted hover:border-accent hover:text-accent transition-colors"
        >
          View Profile
        </Link>
        <button className="px-4 py-2 rounded-pill bg-accent text-xs font-semibold text-bg hover:opacity-90 transition-opacity">
          Follow
        </button>
      </div>
    </div>
  );
}
