"use client";

import { useEffect, useState } from "react";
import { Fixture, FixturesApi } from "@/lib/api/FixtureApi";

// ── Helpers ───────────────────────────────────────────────────────────

function formatKickoff(dateStr: string): string {
  return new Date(dateStr).toLocaleTimeString("es-CO", {
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "America/Bogota",
  });
}

const statusLabel: Record<string, { label: string; style: string }> = {
  NS: {
    label: "Por jugar",
    style: "text-text-muted bg-bg border border-border",
  },
  "1H": {
    label: "1er tiempo",
    style:
      "text-accent bg-accent/10 border border-accent/20 animate-pulse-slow",
  },
  HT: {
    label: "Descanso",
    style: "text-warn bg-warn/10 border border-warn/20",
  },
  "2H": {
    label: "2do tiempo",
    style:
      "text-accent bg-accent/10 border border-accent/20 animate-pulse-slow",
  },
  FT: {
    label: "Finalizado",
    style: "text-text-muted bg-bg border border-border",
  },
  PST: {
    label: "Aplazado",
    style: "text-danger bg-danger/10 border border-danger/20",
  },
  CANC: {
    label: "Cancelado",
    style: "text-danger bg-danger/10 border border-danger/20",
  },
};

// ── Skeleton ──────────────────────────────────────────────────────────

function FixtureSkeleton() {
  return (
    <div className="p-3 animate-pulse">
      <div className="flex items-center justify-between gap-3">
        <div className="h-3 w-24 bg-bg-hover rounded flex-1" />
        <div className="h-5 w-14 bg-bg-hover rounded-pill" />
        <div className="h-3 w-24 bg-bg-hover rounded flex-1" />
      </div>
    </div>
  );
}

// ── Tarjeta de partido ────────────────────────────────────────────────

function FixtureCard({ fixture }: { fixture: Fixture }) {
  const status = statusLabel[fixture.status] ?? {
    label: fixture.status,
    style: "text-text-muted bg-bg border border-border",
  };

  const isLive = ["1H", "HT", "2H"].includes(fixture.status);

  return (
    <div
      className={`
      p-3 rounded-lg border transition-colors
      ${
        isLive
          ? "border-accent/20 bg-accent/5"
          : "border-border bg-bg hover:border-border-bright"
      }
    `}
    >
      {/* Hora */}
      <p className="text-xs text-text-muted text-center mb-2">
        {formatKickoff(fixture.date)}
      </p>

      {/* Equipos */}
      <div className="flex items-center gap-2 justify-between">
        {/* Local */}
        <div className="flex-1 flex items-center gap-2 justify-end">
          {fixture.homeLogo && (
            <img
              src={fixture.homeLogo}
              alt={fixture.homeTeam}
              className="w-5 h-5 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
          <span className="text-xs font-semibold text-text text-right truncate max-w-[80px]">
            {fixture.homeTeam}
          </span>
        </div>

        {/* Status */}
        <span
          className={`text-[10px] font-medium px-2 py-0.5 rounded-pill flex-shrink-0 ${status.style}`}
        >
          {isLive && (
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent mr-1 animate-pulse" />
          )}
          {status.label}
        </span>

        {/* Visitante */}
        <div className="flex-1 flex items-center gap-2">
          <span className="text-xs font-semibold text-text truncate max-w-[80px]">
            {fixture.awayTeam}
          </span>
          {fixture.awayLogo && (
            <img
              src={fixture.awayLogo}
              alt={fixture.awayTeam}
              className="w-5 h-5 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}

// ── Componente principal ──────────────────────────────────────────────

export default function TodayFixtures() {
  const [byLeague, setByLeague] = useState<Record<string, Fixture[]>>({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  useEffect(() => {
    FixturesApi.today()
      .then((res) => {
        setByLeague(res.data.byLeague);
        // Expandir la primera liga automáticamente
        const firstLeague = Object.keys(res.data.byLeague)[0];
        if (firstLeague) setExpanded(firstLeague);
      })
      .catch((err) => setError(err.message ?? "Error cargando partidos"))
      .finally(() => setLoading(false));
  }, []);

  const totalFixtures = Object.values(byLeague).reduce(
    (acc, fixtures) => acc + fixtures.length,
    0,
  );

  return (
    <section className="border-t border-border bg-bg-card">
      <div className="mx-auto max-w-6xl px-4 py-16">
        {/* Header */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-text mb-1">Partidos de hoy</h2>
          <p className="text-text-muted text-sm">
            {loading
              ? "Cargando..."
              : `${totalFixtures} partidos disponibles para pronosticar`}
          </p>
        </div>

        {/* Contenido */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="rounded-card border border-border bg-bg p-4 space-y-2"
              >
                <div className="h-3 w-32 bg-bg-hover rounded animate-pulse" />
                {[...Array(3)].map((_, j) => (
                  <FixtureSkeleton key={j} />
                ))}
              </div>
            ))}
          </div>
        ) : error ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-3xl">⚠️</span>
            <p className="text-text-muted text-sm">{error}</p>
          </div>
        ) : totalFixtures === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <span className="text-3xl">📅</span>
            <p className="text-text-muted text-sm">
              No hay partidos disponibles hoy
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {Object.entries(byLeague).map(([leagueName, fixtures]) => {
              const isExpanded = expanded === leagueName;
              const liveCount = fixtures.filter((f) =>
                ["1H", "HT", "2H"].includes(f.status),
              ).length;

              return (
                <div
                  key={leagueName}
                  className="rounded-card border border-border bg-bg overflow-hidden"
                >
                  {/* Header de liga */}
                  <button
                    onClick={() => setExpanded(isExpanded ? null : leagueName)}
                    className="w-full flex items-center justify-between px-4 py-3 hover:bg-bg-hover transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-sm font-semibold text-text truncate">
                        {leagueName}
                      </span>
                      {liveCount > 0 && (
                        <span className="text-[10px] font-medium text-accent bg-accent/10 border border-accent/20 px-1.5 py-0.5 rounded-pill flex-shrink-0">
                          {liveCount} en vivo
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-text-muted">
                        {fixtures.length} partidos
                      </span>
                      <svg
                        className={`w-4 h-4 text-text-muted transition-transform ${isExpanded ? "rotate-180" : ""}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 9l-7 7-7-7"
                        />
                      </svg>
                    </div>
                  </button>

                  {/* Partidos de esa liga */}
                  {isExpanded && (
                    <div className="border-t border-border divide-y divide-border animate-fade-in">
                      {fixtures.map((fixture) => (
                        <FixtureCard
                          key={fixture.fixtureId}
                          fixture={fixture}
                        />
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* CTA final */}
        {!loading && !error && totalFixtures > 0 && (
          <div className="mt-12 text-center">
            <p className="text-text-muted text-sm mb-4">
              ¿Eres tipster? Publica tus pronósticos y construye tu reputación
              verificada
            </p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <a
                href="/register?role=TIPSTER"
                className="rounded-pill bg-accent px-6 py-2.5 text-sm font-semibold text-bg hover:bg-accent-dim transition-colors"
              >
                Registrarme como tipster
              </a>

              <a
                href="/register?role=BETTOR"
                className="rounded-pill border border-border px-6 py-2.5 text-sm font-medium text-text-muted hover:border-accent hover:text-accent transition-colors"
              >
                Seguir tipsters
              </a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
