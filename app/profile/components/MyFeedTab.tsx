// Core
import Link from "next/link";
import { toast } from "sonner";
import { useEffect, useState } from "react";

// Components
import PickCard from "@/app/components/PickCard";
import LoadingScreen from "@/app/components/LoadingScreen";

// Apis
import { Pagination } from "@/lib/api/api";
import { TipsterApi } from "@/lib/api/TipsterApi";
import { Pick, StatusPick } from "@/lib/api/PickApi";

interface MyFeedTabProps {
  profileId: string;
}

const PICK_FILTERS: { value: StatusPick | "all"; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: StatusPick.LOCKED, label: "Locked" },
  { value: StatusPick.LOST, label: "Lost" },
  { value: StatusPick.PENDING, label: "Pending" },
  { value: StatusPick.VOID, label: "Void" },
  { value: StatusPick.WON, label: "Won" },
];

const MyFeedTab = ({ profileId }: MyFeedTabProps) => {
  const [loading, setLoading] = useState(true);
  const [picks, setPicks] = useState<Pick[]>([]);

  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState<Pagination | null>(null);

  const [pickFilter, setPickFilter] = useState<StatusPick | "all">("all");

  const totalPages = pagination?.totalPages ?? 1;

  const filteredPicks = (picks ?? []).filter(
    (p) => pickFilter === "all" || p.status === pickFilter,
  );

  useEffect(() => {
    setLoading(true);

    TipsterApi.picks(profileId)
      .then((res) => {
        setPicks(res.data.picks);
        setPagination(res.data.pagination);
      })
      .catch((err) => toast.error(err.message ?? "Usuario no encontrado"))
      .finally(() => setLoading(false));
  }, [profileId]);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-text">My Active Picks</h2>
        <Link
          href="/picks/new"
          className="rounded-pill bg-accent px-4 py-1.5 text-xs font-semibold text-bg hover:opacity-90 transition-opacity"
        >
          + Publicar pick
        </Link>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {PICK_FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => {
              setPickFilter(f.value);
              setPage(1);
            }}
            className={`px-3 py-1.5 rounded-pill text-xs font-medium transition-colors border ${
              pickFilter === f.value
                ? "bg-accent text-bg border-accent"
                : "border-border text-text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {loading && <LoadingScreen text="Cargando picks del tipster..." />}

      {filteredPicks.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 gap-3">
          <span className="text-4xl">📭</span>
          <p className="text-text-muted text-sm">Aún no has publicado picks</p>
          <Link
            href="/picks/new"
            className="text-accent hover:underline text-sm font-medium"
          >
            Publicar mi primer pick →
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredPicks.map((pick) => (
            <PickCard key={pick.id} pick={pick} showTipster={false} />
          ))}
        </div>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-3">
          <button
            onClick={() => setPage((p) => p - 1)}
            disabled={page === 1}
            className="px-4 py-2 rounded-lg border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            ← Anterior
          </button>
          <span className="text-sm text-text-muted">
            {page} / {totalPages}
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page === totalPages}
            className="px-4 py-2 rounded-lg border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Siguiente →
          </button>
        </div>
      )}

      <button className="w-full py-3 rounded-card border border-border text-sm text-text-muted hover:border-accent hover:text-accent transition-colors">
        Load More History
      </button>
    </div>
  );
};

export default MyFeedTab;
