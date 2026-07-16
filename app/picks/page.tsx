"use client";

import { toast } from "sonner";
import { Pagination } from "@/lib/api/api";
import PickCard from "./components/PickCard";
import PickFilters from "./components/PickFilters";
import LoadingScreen from "../components/LoadingScreen";
import { useEffect, useState, useCallback } from "react";
import { PicksApi, PicksListParams, Pick } from "@/lib/api/PickApi";

const DEFAULT_FILTERS: PicksListParams = {
  statusGroup: "active",
  sport: "football",
  minOdds: undefined,
  maxOdds: undefined,
  league: undefined,
  sortBy: "latest",
  page: 1,
  limit: 10,
};

const SORT_OPTIONS: { value: PicksListParams["sortBy"]; label: string }[] = [
  { value: "latest", label: "Latest" },
  { value: "oldest", label: "Oldest" },
  { value: "odds", label: "Odds" },
  { value: "stake", label: "Stake" },
];

export default function PicksPage() {
  const [picks, setPicks] = useState<Pick[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [filters, setFilters] = useState<PicksListParams>(DEFAULT_FILTERS);
  const [loading, setLoading] = useState(true);

  const fetchPicks = useCallback(async (params: PicksListParams) => {
    setLoading(true);
    try {
      const res = await PicksApi.list(params);
      if (res.success) {
        setPicks(res.data.picks);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Error cargando picks");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchPicks(filters);
  }, [filters, fetchPicks]);

  const handleFilterChange = (partial: Partial<PicksListParams>) => {
    setFilters((prev) => ({ ...prev, ...partial, page: 1 }));
  };

  const handleReset = () => setFilters(DEFAULT_FILTERS);

  const handleLoadMore = () => {
    if (!pagination?.hasMore) return;
    setFilters((prev) => ({ ...prev, page: (prev.page ?? 1) + 1 }));
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex gap-6 items-start">
          {/* ── Sidebar filtros ── */}
          <aside className="hidden lg:block w-64 shrink-0">
            <PickFilters
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
          </aside>

          {/* ── Main ── */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-center justify-between mb-6 gap-4">
              <p className="text-sm font-bold text-text">
                <span className="text-accent">
                  {pagination?.total.toLocaleString() ?? "—"}
                </span>{" "}
                Picks Found
              </p>

              {/* Sort */}
              <div className="flex items-center gap-2">
                <span className="text-xs text-text-muted font-medium uppercase tracking-wider">
                  Sort by:
                </span>
                <select
                  value={filters.sortBy}
                  onChange={(e) =>
                    handleFilterChange({
                      sortBy: e.target.value as PicksListParams["sortBy"],
                    })
                  }
                  className="bg-bg-card border border-border rounded-lg px-3 py-1.5 text-sm text-text focus:outline-none focus:border-accent transition-colors cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Picks list */}
            {loading ? (
              <LoadingScreen text="Cargando picks..." />
            ) : picks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <span className="text-4xl">📭</span>
                <p className="text-text-muted text-sm">
                  No picks found with the current filters
                </p>
                <button
                  onClick={handleReset}
                  className="text-accent hover:underline text-sm font-medium"
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-4">
                {picks.map((pick) => (
                  <PickCard key={pick.id} pick={pick} showTipster />
                ))}
              </div>
            )}

            {/* Load more */}
            {!loading && pagination?.hasMore && (
              <button
                onClick={handleLoadMore}
                className="mt-8 w-full py-3.5 rounded-card border border-border text-sm font-semibold text-text-muted hover:border-accent hover:text-accent transition-colors flex items-center justify-center gap-2"
              >
                LOAD MORE PICKS
                <span className="text-base">⌄</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
