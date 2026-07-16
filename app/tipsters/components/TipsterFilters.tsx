"use client";

import { TipsterListParams, WinRateFilter } from "@/lib/api/TipsterApi";

const WIN_RATE_OPTIONS: { value: WinRateFilter; label: string }[] = [
  { value: 50, label: "50%+" },
  { value: 65, label: "65%+" },
  { value: 75, label: "75%+" },
];

const PRICE_OPTIONS = [
  { value: undefined, label: "Any Price" },
  { value: 50000, label: "Under $50k" },
  { value: 100000, label: "Under $100k" },
  { value: 200000, label: "Under $200k" },
];

interface Props {
  filters: TipsterListParams;
  onChange: (partial: Partial<TipsterListParams>) => void;
  onReset: () => void;
}

export default function TipsterFilters({ filters, onChange, onReset }: Props) {
  return (
    <div className="rounded-card bg-bg-card border border-border p-5 flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-bold text-text">Filters</span>
        <button
          onClick={onReset}
          className="text-xs font-medium text-accent hover:underline"
        >
          Reset
        </button>
      </div>

      {/* Sport — por ahora solo soccer */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Sport
        </label>
        <div className="flex flex-col gap-2">
          {[
            { value: "soccer", label: "Soccer", count: "1.2k" },
            { value: "basketball", label: "Basketball", count: "842" },
            { value: "tennis", label: "Tennis", count: "521" },
          ].map((sport) => (
            <label
              key={sport.value}
              className="flex items-center justify-between cursor-pointer group"
            >
              <div className="flex items-center gap-2">
                <div
                  className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    filters.sport === sport.value
                      ? "bg-accent border-accent"
                      : "border-border group-hover:border-accent"
                  }`}
                  onClick={() => onChange({ sport: sport.value as "soccer" })}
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

      {/* Min Yield slider */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Min Yield (%)
        </label>
        <input
          type="range"
          min={0}
          max={25}
          step={1}
          value={filters.minYield ?? 0}
          onChange={(e) => onChange({ minYield: Number(e.target.value) })}
          className="w-full accent-accent cursor-pointer"
        />
        <div className="flex items-center justify-between">
          <span className="text-[11px] text-text-muted">0%</span>
          <span className="text-[11px] text-accent font-medium">
            +{filters.minYield ?? 0}%
          </span>
          <span className="text-[11px] text-text-muted">+25%</span>
        </div>
      </div>

      {/* Win Rate */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Win Rate
        </label>
        <div className="grid grid-cols-2 gap-2">
          {WIN_RATE_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() =>
                onChange({
                  minWinRate:
                    filters.minWinRate === opt.value ? undefined : opt.value,
                })
              }
              className={`py-2 rounded-lg text-xs font-semibold border transition-colors ${
                filters.minWinRate === opt.value
                  ? "bg-accent/10 border-accent text-accent"
                  : "border-border text-text-muted hover:border-accent hover:text-accent"
              }`}
            >
              {opt.label}
            </button>
          ))}
          <button
            onClick={() => onChange({ minWinRate: 75 })}
            className={`py-2 rounded-lg text-xs font-semibold border transition-colors col-span-2 ${
              filters.minWinRate === 75
                ? "bg-accent/10 border-accent text-accent"
                : "border-border text-text-muted hover:border-accent hover:text-accent"
            }`}
          >
            Top 1%
          </button>
        </div>
      </div>

      {/* Subscription Price */}
      <div className="flex flex-col gap-2">
        <label className="text-[11px] font-bold uppercase tracking-wider text-text-muted">
          Subscription Price
        </label>
        <select
          value={filters.maxPrice ?? ""}
          onChange={(e) =>
            onChange({
              maxPrice: e.target.value ? Number(e.target.value) : undefined,
            })
          }
          className="w-full rounded-lg bg-bg border border-border px-3 py-2.5 text-sm text-text focus:outline-none focus:border-accent transition-colors cursor-pointer"
        >
          {PRICE_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value ?? ""}>
              {opt.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
