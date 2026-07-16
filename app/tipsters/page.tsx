"use client";

import {
  TipsterApi,
  TipsterListItem,
  TipsterListParams,
  TipsterListPagination,
} from "@/lib/api/TipsterApi";
import { toast } from "sonner";
import { Role } from "@/lib/api/AuthApi";
import { useAuth } from "@/lib/auth-context";
import TipsterCard from "./components/TipsterCard";
import PremiumBanner from "../components/PremiumBanner";
import { useEffect, useState, useCallback } from "react";
import TipsterFilters from "./components/TipsterFilters";
import TipsterCardList from "./components/TipsterCardList";

type ViewMode = "grid" | "list";

const DEFAULT_FILTERS: TipsterListParams = {
  page: 1,
  limit: 12,
  minYield: 0,
  sport: "soccer",
  maxPrice: undefined,
  minWinRate: undefined,
};

export default function TipstersPage() {
  const { user } = useAuth();
  const isBettor = user?.role === Role.BETTOR;

  const [tipsters, setTipsters] = useState<TipsterListItem[]>([]);
  const [pagination, setPagination] = useState<TipsterListPagination | null>(
    null,
  );
  const [filters, setFilters] = useState<TipsterListParams>(DEFAULT_FILTERS);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [loading, setLoading] = useState(true);

  const fetchTipsters = useCallback(async (params: TipsterListParams) => {
    setLoading(true);
    try {
      const res = await TipsterApi.list(params);
      if (res.success) {
        setTipsters(res.data.tipsters);
        setPagination(res.data.pagination);
      }
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Error cargando los tipsters",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTipsters(filters);
  }, [filters, fetchTipsters]);

  const handleFilterChange = (partial: Partial<TipsterListParams>) => {
    setFilters((prev) => ({ ...prev, ...partial, page: 1 }));
  };

  const handleReset = () => setFilters(DEFAULT_FILTERS);

  const handlePage = (page: number) => {
    setFilters((prev) => ({ ...prev, page }));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Paginación estilo imagen
  const renderPagination = () => {
    if (!pagination || pagination.totalPages <= 1) return null;

    const { page, totalPages } = pagination;
    const pages: (number | "...")[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push("...");
      for (
        let i = Math.max(2, page - 1);
        i <= Math.min(totalPages - 1, page + 1);
        i++
      ) {
        pages.push(i);
      }
      if (page < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }

    return (
      <div className="flex items-center justify-between mt-10">
        <button
          onClick={() => handlePage(page - 1)}
          disabled={page === 1}
          className="flex items-center gap-1 px-4 py-2 text-sm text-text-muted hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        <div className="flex items-center gap-1">
          {pages.map((p, i) =>
            p === "..." ? (
              <span key={`dots-${i}`} className="px-2 text-text-muted text-sm">
                ...
              </span>
            ) : (
              <button
                key={p}
                onClick={() => handlePage(p as number)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  p === page
                    ? "bg-accent text-bg"
                    : "text-text-muted hover:text-accent"
                }`}
              >
                {p}
              </button>
            ),
          )}
        </div>

        <button
          onClick={() => handlePage(page + 1)}
          disabled={page === totalPages}
          className="flex items-center gap-1 px-4 py-2 text-sm text-text-muted hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next →
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex gap-6 items-start">
          {/* ── Sidebar ── */}
          <aside className="hidden lg:flex flex-col gap-4 w-64 shrink-0">
            <TipsterFilters
              filters={filters}
              onChange={handleFilterChange}
              onReset={handleReset}
            />
            {isBettor && <PremiumBanner />}
          </aside>

          {/* ── Main ── */}
          <div className="flex-1 min-w-0">
            {/* Header */}
            <div className="flex items-start justify-between mb-6 gap-4">
              <div>
                <h1 className="text-2xl font-bold text-text">
                  Verified Tipsters
                </h1>
                <p className="text-sm text-text-muted mt-1">
                  {pagination
                    ? `Showing ${pagination.total.toLocaleString()} professional analysts ranking by performance.`
                    : "Loading tipsters..."}
                </p>
              </div>

              {/* View toggle */}
              <div className="flex items-center border border-border rounded-lg overflow-hidden shrink-0">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    viewMode === "grid"
                      ? "bg-bg-hover text-text"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  Grid View
                </button>
                <div className="w-px h-full bg-border" />
                <button
                  onClick={() => setViewMode("list")}
                  className={`px-4 py-2 text-sm font-medium transition-colors ${
                    viewMode === "list"
                      ? "bg-bg-hover text-text"
                      : "text-text-muted hover:text-text"
                  }`}
                >
                  List View
                </button>
              </div>
            </div>

            {/* Grid / List */}
            {loading ? (
              <div
                className={
                  viewMode === "grid"
                    ? "grid grid-cols-1 xl:grid-cols-2 gap-4"
                    : "flex flex-col gap-3"
                }
              >
                {[...Array(6)].map((_, i) => (
                  <div
                    key={i}
                    className="h-64 rounded-card bg-bg-card border border-border animate-pulse"
                  />
                ))}
              </div>
            ) : tipsters.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 gap-3">
                <span className="text-4xl">🔍</span>
                <p className="text-text-muted text-sm">
                  No tipsters found with the current filters
                </p>
                <button
                  onClick={handleReset}
                  className="text-accent hover:underline text-sm font-medium"
                >
                  Reset filters
                </button>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {tipsters.map((tipster) => (
                  <TipsterCard key={tipster.id} tipster={tipster} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col gap-3">
                {tipsters.map((tipster) => (
                  <TipsterCardList key={tipster.id} tipster={tipster} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {renderPagination()}
          </div>
        </div>
      </div>
    </div>
  );
}
