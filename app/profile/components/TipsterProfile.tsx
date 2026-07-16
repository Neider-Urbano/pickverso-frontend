"use client";

// Core
import Link from "next/link";
import { useState } from "react";

// Components
import Avatar from "@/app/components/Avatar";
import TipsterStatRow from "@/app/components/TipsterStatRow";

// Apis
import { UserProfile } from "@/lib/api/UserApi";
import MyFeedTab from "./MyFeedTab";

const TIPSTER_TABS = [
  { key: "feed", label: "My Feed" },
  { key: "subscribers", label: "Subscribers" },
] as const;

type TipsterTab = (typeof TIPSTER_TABS)[number]["key"];

interface TipsterProfileProps {
  profile: UserProfile;
}

export default function TipsterProfile({ profile }: TipsterProfileProps) {
  const [activeTab, setActiveTab] = useState<TipsterTab>("feed");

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

                    <span className="text-[11px] font-bold uppercase tracking-wider text-accent bg-accent/10 border border-accent/20 px-2.5 py-0.5 rounded-pill">
                      Pro Tipster
                    </span>

                    {profile.subscriptionPrice && (
                      <span className="text-[11px] font-medium text-warn bg-warn/10 border border-warn/20 px-2 py-0.5 rounded-pill">
                        ⭐ Premium · $
                        {profile.subscriptionPrice.toLocaleString("es-CO")}{" "}
                        COP/mes
                      </span>
                    )}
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
                    {profile.followersCount} seguidores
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
                <p className="text-sm text-text-muted leading-relaxed mt-3 mb-4 max-w-lg">
                  {profile.bio}
                </p>
              )}

              {profile.stats && (
                <TipsterStatRow
                  yield={Number(profile.stats.yield)}
                  winRate={Number(profile.stats.winRate)}
                  totalPicks={profile.stats.totalPicks}
                  unitsWon={Number(profile.stats.unitsWon)}
                  streak={profile.stats.streak}
                  size="md"
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* ── Tabs ── */}
      <div className="border-b border-border bg-bg-card sticky top-0 z-10">
        <div className="mx-auto max-w-4xl px-4">
          <div className="flex items-center overflow-x-auto">
            {TIPSTER_TABS.map((tab) => (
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
        {activeTab === "feed" && <MyFeedTab profileId={profile.id} />}

        {/* Subscribers */}
        {activeTab === "subscribers" && (
          <div className="flex flex-col gap-4">
            <h2 className="text-base font-bold text-text">Suscriptores</h2>
            <p className="text-text-muted text-sm py-8 text-center">
              Próximamente — gestión de suscriptores
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
