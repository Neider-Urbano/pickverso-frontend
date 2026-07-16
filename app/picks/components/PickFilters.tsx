"use client";

import { PicksListParams, SportFilter } from "@/lib/api/PickApi";

const POPULAR_LEAGUES = ["Champions League", "NBA", "Premier League", "ATP"];

const SPORTS: { value: SportFilter; label: string; count: number }[] = [
  { value: "football", label: "Soccer", count: 124 },
  { value: "basketball", label: "Basketball", count: 52 },
  { value: "tennis", label: "Tennis", count: 18 },
];

interface Props {
  filters: PicksListParams;
  onChange: (partial: Partial<PicksListParams>) => void;
  onReset: () => void;
}

export default function PickFilters({ filters, onChange, onReset }: Props) {
  return (
    <div className="rounded-card bg-bg-card border border-border p-5 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-accent uppercase tracking-wider">
          Filters
        </span>
        <button
          onClick={onReset}
          className="text-xs font-medium text-text-muted hover:text-accent transition-colors"
        >
          Clear All
        </button>
      </div>

      {/* Status group */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Status
        </label>
        <div className="grid grid-cols-2 p-1 bg-bg border border-border rounded-lg">
          <button
            onClick={() => onChange({ statusGroup: "active" })}
            className={`py-2 rounded-md text-xs font-semibold transition-all ${
              filters.statusGroup === "active"
                ? "bg-accent text-bg"
                : "text-text-muted hover:text-text"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => onChange({ statusGroup: "finished" })}
            className={`py-2 rounded-md text-xs font-semibold transition-all ${
              filters.statusGroup === "finished"
                ? "bg-bg-hover text-text"
                : "text-text-muted hover:text-text"
            }`}
          >
            Finished
          </button>
        </div>
      </div>

      {/* Sports */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Sports
        </label>
        <div className="flex flex-col gap-2">
          {SPORTS.map((sport) => (
            <label
              key={sport.value}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <div
                  onClick={() =>
                    onChange({
                      sport:
                        filters.sport === sport.value ? undefined : sport.value,
                    })
                  }
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                    filters.sport === sport.value
                      ? "bg-accent border-accent"
                      : "border-border group-hover:border-accent"
                  }`}
                >
                  {filters.sport === sport.value && (
                    <span className="text-bg text-[10px] font-bold">✓</span>
                  )}
                </div>
                <span className="text-sm text-text">{sport.label}</span>
              </div>
              <span className="text-xs text-text-muted">{sport.count}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Odds range */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Odds Range
        </label>
        <input
          type="range"
          min={1.2}
          max={5}
          step={0.1}
          value={filters.maxOdds ?? 5}
          onChange={(e) => onChange({ maxOdds: Number(e.target.value) })}
          className="w-full accent-accent cursor-pointer"
        />
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-text-muted">1.20</span>
          <span className="text-[11px] text-accent font-medium">
            {(filters.maxOdds ?? 5).toFixed(2)}
            {(filters.maxOdds ?? 5) >= 5 ? "+" : ""}
          </span>
          <span className="text-[11px] text-text-muted">5.00+</span>
        </div>
      </div>

      {/* Popular leagues */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Popular Leagues
        </label>
        <div className="flex flex-wrap gap-2">
          {POPULAR_LEAGUES.map((league) => (
            <button
              key={league}
              onClick={() =>
                onChange({
                  league: filters.league === league ? undefined : league,
                })
              }
              className={`px-3 py-1.5 rounded-pill text-xs font-medium border transition-colors ${
                filters.league === league
                  ? "bg-accent/10 border-accent text-accent"
                  : "border-border text-text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {league}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
