"use client";

// Core
import Link from "next/link";
import { toast } from "sonner";
import { useEffect, useState } from "react";

// Component
import Avatar from "@/app/components/Avatar";

// Apis
import { Subscription } from "@/lib/api/SubscriptionApi";
import { UserProfile } from "@/lib/api/UserApi";
import StatBadge from "@/app/components/StatBadge";

const BETTOR_TABS = [
  { key: "feed", label: "My Feed" },
  { key: "following", label: "Following" },
  { key: "subscriptions", label: "Subscriptions" },
] as const;

type BettorTab = (typeof BETTOR_TABS)[number]["key"];

function SubStatusBadge({ status }: { status: Subscription["status"] }) {
  const map = {
    ACTIVE: {
      label: "Activa",
      className: "text-accent bg-accent/10 border-accent/20",
    },
    CANCELLED: {
      label: "Cancelada",
      className: "text-danger bg-danger/10 border-danger/20",
    },
    EXPIRED: {
      label: "Expirada",
      className: "text-text-muted bg-bg border-border",
    },
  };
  const { label, className } = map[status];
  return (
    <span
      className={`text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-pill border ${className}`}
    >
      {label}
    </span>
  );
}

interface BettorProfileProps {
  profile: UserProfile;
}

export default function BettorProfile({ profile }: BettorProfileProps) {
  const [activeTab, setActiveTab] = useState<BettorTab>("feed");

  const bettorStats = profile.bettorStats;

  return (
    <div className="min-h-screen bg-bg">
      {/* ── Header ── */}
      <div className="border-b border-border bg-bg-card">
        <div className="mx-auto max-w-4xl px-4 py-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            <Avatar
              size="xl"
              showVerified
              username={profile.username}
              avatarUrl={profile.avatarUrl}
              isVerified={profile.isVerified}
            />

            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h1 className="text-2xl font-bold text-text">
                      {profile.username}
                    </h1>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-text-muted bg-bg border border-border px-2.5 py-0.5 rounded-pill">
                      Apostador
                    </span>
                  </div>

                  <p className="text-sm text-text-muted mt-1 flex items-center gap-1.5">
                    <span>📅</span>
                    Member since{" "}
                    {new Date(profile.createdAt).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>

                  <p className="text-xs text-text-muted mt-0.5">
                    Siguiendo {profile.followingCount} tipsters ·{" "}
                    {profile.activeSubsCount} suscripciones activas
                  </p>
                </div>

                <Link
                  href="/settings"
                  className="flex items-center gap-2 rounded-pill border border-border px-4 py-2 text-sm font-medium text-text-muted hover:border-accent hover:text-accent transition-colors"
                >
                  ⚙️ Edit Profile
                </Link>
              </div>

              {profile.bio && (
                <p className="text-sm text-text-muted leading-relaxed mt-3 max-w-lg">
                  {profile.bio}
                </p>
              )}

              {bettorStats && (
                <div className="flex flex-wrap gap-2">
                  <StatBadge
                    label="Suscripciones"
                    value={bettorStats.activeSubscriptions}
                    type="picks"
                  />

                  <StatBadge
                    label="Picks seguidos"
                    value={bettorStats.followedPicks}
                    type="picks"
                  />

                  <StatBadge
                    label="Win rate"
                    value={bettorStats.followedWinRate}
                    type="winrate"
                    suffix="%"
                  />

                  <StatBadge
                    label="ROI"
                    value={bettorStats.roi}
                    type="yield"
                    suffix="%"
                  />

                  <StatBadge
                    label="Profit/Loss"
                    value={bettorStats.totalProfitLoss}
                    type="money"
                    suffix=" COP"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="border-b border-border bg-bg-card sticky top-0 z-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center overflow-x-auto">
            {BETTOR_TABS.map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`px-5 py-4 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeTab === tab.key
                    ? "border-accent text-accent"
                    : "border-transparent text-text-muted hover:text-text"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Contenido ── */}
      <div className="mx-auto max-w-4xl px-4 py-8">
        {/* Feed */}
        {activeTab === "feed" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-base font-bold text-text">Mi Feed</h2>
            <div className="flex flex-col items-center justify-center py-16 gap-3">
              <span className="text-4xl">📡</span>
              <p className="text-text-muted text-sm text-center">
                Los picks de los tipsters que sigues aparecerán aquí
              </p>
              <Link
                href="/"
                className="text-accent hover:underline text-sm font-medium"
              >
                Explorar tipsters →
              </Link>
            </div>
          </div>
        )}

        {/* Following */}
        {activeTab === "following" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-base font-bold text-text">Tipsters que sigo</h2>
            <p className="text-text-muted text-sm py-8 text-center">
              Próximamente — lista de tipsters seguidos
            </p>
          </div>
        )}

        {/* Subscriptions */}
        {activeTab === "subscriptions" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-base font-bold text-text">Mis suscripciones</h2>
            {/* {!profile.subscriptions?.length ? (
              <div className="flex flex-col items-center justify-center py-16 gap-3">
                <span className="text-4xl">💳</span>
                <p className="text-text-muted text-sm">
                  No tienes suscripciones activas
                </p>
                <Link
                  href="/"
                  className="text-accent hover:underline text-sm font-medium"
                >
                  Ver tipsters premium →
                </Link>
              </div>
            ) : (
              <div className="space-y-3">
                {profile.subscriptions.map((sub) => (
                  <div
                    key={sub.id}
                    className="flex items-center justify-between rounded-card bg-bg-card border border-border px-5 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar
                        username={sub.tipster.username}
                        avatarUrl={sub.tipster.avatarUrl}
                        size="sm"
                        showVerified
                        isVerified={sub.tipster.isVerified}
                      />
                      <div>
                        <p className="text-sm font-semibold text-text">
                          @{sub.tipster.username}
                        </p>
                        <p className="text-xs text-text-muted">
                          Renueva:{" "}
                          {new Date(sub.renewsAt).toLocaleDateString("es-CO")}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-text">
                        ${Number(sub.planPrice).toLocaleString("es-CO")}{" "}
                        {sub.currency}/mes
                      </span>
                      <SubStatusBadge status={sub.status} />
                    </div>
                  </div>
                ))}
              </div>
            )} */}
          </div>
        )}
      </div>
    </div>
  );
}
