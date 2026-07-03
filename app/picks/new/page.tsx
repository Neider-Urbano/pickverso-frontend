"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";
import { Fixture, FixturesApi } from "@/lib/api/FixtureApi";
import { PicksApi } from "@/lib/api/PickApi";

// ── Tipos de apuesta disponibles ─────────────────────────────────────

const PICK_TYPES = [
  {
    value: "1X2",
    label: "Resultado final (1X2)",
    values: ["Local", "Empate", "Visitante"],
  },
  {
    value: "BTTS",
    label: "Ambos anotan (BTTS)",
    values: ["Sí", "No"],
  },
  {
    value: "Over/Under",
    label: "Más/Menos goles",
    values: [
      "Over 1.5",
      "Over 2.5",
      "Over 3.5",
      "Under 1.5",
      "Under 2.5",
      "Under 3.5",
    ],
  },
  {
    value: "Doble oportunidad",
    label: "Doble oportunidad",
    values: ["1X", "X2", "12"],
  },
];

// ── Componente de búsqueda de partidos ────────────────────────────────

function FixtureSearch({
  onSelect,
  token,
}: {
  onSelect: (fixture: Fixture) => void;
  token: string;
}) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Fixture[]>([]);
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<Fixture | null>(null);

  // Debounce de 500ms para no saturar la API
  useEffect(() => {
    if (query.length < 2) {
      setResults([]);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(true);
      FixturesApi.search(query, token)
        .then((res) => setResults(res.data.fixtures))
        .catch(console.error)
        .finally(() => setLoading(false));
    }, 500);

    return () => clearTimeout(timer);
  }, [query, token]);

  const handleSelect = (fixture: Fixture) => {
    setSelected(fixture);
    setResults([]);
    setQuery("");
    onSelect(fixture);
  };

  const handleClear = () => {
    setSelected(null);
    setQuery("");
    setResults([]);
    onSelect(null as unknown as Fixture);
  };

  // Partido seleccionado
  if (selected) {
    return (
      <div className="rounded-lg bg-bg border border-accent/30 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <p className="text-xs text-text-muted mb-1 font-medium uppercase tracking-wide">
              {selected.league} · {selected.country}
            </p>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                {selected.homeLogo && (
                  <img
                    src={selected.homeLogo}
                    alt=""
                    className="w-5 h-5 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
                <span className="text-sm font-semibold text-text">
                  {selected.homeTeam}
                </span>
              </div>
              <span className="text-xs text-text-muted font-bold">VS</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-semibold text-text">
                  {selected.awayTeam}
                </span>
                {selected.awayLogo && (
                  <img
                    src={selected.awayLogo}
                    alt=""
                    className="w-5 h-5 object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />
                )}
              </div>
            </div>
            <p className="text-xs text-accent mt-1">
              {new Date(selected.date).toLocaleDateString("es-CO", {
                weekday: "long",
                day: "numeric",
                month: "long",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "America/Bogota",
              })}
            </p>
          </div>
          <button
            onClick={handleClear}
            className="text-text-muted hover:text-danger transition-colors text-lg leading-none flex-shrink-0"
          >
            ✕
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative">
      <div className="relative">
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted">
          🔍
        </span>
        <input
          type="text"
          placeholder="Buscar equipo o liga... ej: Nacional, Champions"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="
            w-full rounded-lg bg-bg border border-border pl-10 pr-4 py-2.5
            text-sm text-text placeholder:text-text-faint
            focus:outline-none focus:border-accent transition-colors
          "
        />
        {loading && (
          <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted text-xs">
            Buscando...
          </span>
        )}
      </div>

      {/* Resultados */}
      {results.length > 0 && (
        <div className="absolute z-20 mt-1 w-full rounded-lg bg-bg-card border border-border shadow-card-hover overflow-hidden animate-fade-in">
          <div className="max-h-64 overflow-y-auto divide-y divide-border">
            {results.map((fixture) => (
              <button
                key={fixture.fixtureId}
                onClick={() => handleSelect(fixture)}
                className="w-full px-4 py-3 text-left hover:bg-bg-hover transition-colors"
              >
                <p className="text-xs text-text-muted mb-1">
                  {fixture.league} · {fixture.country}
                </p>
                <div className="flex items-center gap-2">
                  {fixture.homeLogo && (
                    <img
                      src={fixture.homeLogo}
                      alt=""
                      className="w-4 h-4 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                  <span className="text-sm font-semibold text-text">
                    {fixture.homeTeam}
                  </span>
                  <span className="text-xs text-text-muted">vs</span>
                  <span className="text-sm font-semibold text-text">
                    {fixture.awayTeam}
                  </span>
                  {fixture.awayLogo && (
                    <img
                      src={fixture.awayLogo}
                      alt=""
                      className="w-4 h-4 object-contain"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  )}
                </div>
                <p className="text-xs text-accent mt-0.5">
                  {new Date(fixture.date).toLocaleDateString("es-CO", {
                    weekday: "short",
                    day: "numeric",
                    month: "short",
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: "America/Bogota",
                  })}
                </p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Sin resultados */}
      {query.length >= 2 && !loading && results.length === 0 && (
        <div className="absolute z-20 mt-1 w-full rounded-lg bg-bg-card border border-border p-4 text-center animate-fade-in">
          <p className="text-sm text-text-muted">
            No se encontraron partidos para {`"${query}"`}
          </p>
        </div>
      )}
    </div>
  );
}

// ── Formulario principal ──────────────────────────────────────────────

interface FormState {
  fixture: Fixture | null;
  pickType: string;
  pickValue: string;
  odds: string;
  stake: number;
  isPremium: boolean;
  analysis: string;
}

export default function NewPickPage() {
  const router = useRouter();
  const { token, isAuth, isTipster, loading: authLoading } = useAuth();

  const [form, setForm] = useState<FormState>({
    fixture: null,
    pickType: "",
    pickValue: "",
    odds: "",
    stake: 3,
    isPremium: false,
    analysis: "",
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Proteger la ruta
  useEffect(() => {
    if (!authLoading) {
      if (!isAuth) router.push("/login");
      if (!isTipster) router.push("/");
    }
  }, [authLoading, isAuth, isTipster]);

  // Reset pickValue cuando cambia pickType
  useEffect(() => {
    setForm((f) => ({ ...f, pickValue: "" }));
  }, [form.pickType]);

  const currentPickType = PICK_TYPES.find((t) => t.value === form.pickType);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fixture || !token) return;

    setError(null);
    setSubmitting(true);

    try {
      await PicksApi.create(
        {
          matchId: String(form.fixture.fixtureId),
          matchDate: form.fixture.date,
          league: form.fixture.league,
          homeTeam: form.fixture.homeTeam,
          awayTeam: form.fixture.awayTeam,
          pickType: form.pickType,
          pickValue: form.pickValue,
          odds: parseFloat(form.odds),
          stake: form.stake,
          isPremium: form.isPremium,
          analysis: form.analysis || undefined,
        },
        token,
      );

      // Redirigir al perfil propio
      router.push(`/tipsters/${(await import("@/lib/auth-context")).useAuth}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error publicando el pick");
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) return null;

  return (
    <main className="min-h-screen bg-bg py-10">
      <div className="mx-auto max-w-2xl px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-text mb-1">
            Publicar pronóstico
          </h1>
          <p className="text-sm text-text-muted">
            El pick se registra con timestamp inmutable — no podrás editarlo
            después de publicarlo.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Error global */}
          {error && (
            <div className="rounded-lg bg-danger/10 border border-danger/20 px-4 py-3 text-sm text-danger animate-fade-in">
              ⚠️ {error}
            </div>
          )}

          {/* ── 1. Partido ─────────────────────────────────────────── */}
          <div className="rounded-card bg-bg-card border border-border p-5">
            <h2 className="text-sm font-semibold text-text mb-1 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-accent text-bg text-xs flex items-center justify-center font-bold">
                1
              </span>
              Elige el partido
            </h2>
            <p className="text-xs text-text-muted mb-4">
              Solo partidos que aún no han comenzado
            </p>
            {token && (
              <FixtureSearch
                token={token}
                onSelect={(fixture) =>
                  setForm((f) => ({
                    ...f,
                    fixture,
                    pickType: "",
                    pickValue: "",
                  }))
                }
              />
            )}
          </div>

          {/* ── 2. Tipo de apuesta ─────────────────────────────────── */}
          <div
            className={`rounded-card bg-bg-card border border-border p-5 transition-opacity ${!form.fixture ? "opacity-40 pointer-events-none" : ""}`}
          >
            <h2 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-accent text-bg text-xs flex items-center justify-center font-bold">
                2
              </span>
              Tipo de apuesta
            </h2>
            <div className="grid grid-cols-2 gap-3">
              {PICK_TYPES.map((type) => (
                <button
                  key={type.value}
                  type="button"
                  onClick={() =>
                    setForm((f) => ({ ...f, pickType: type.value }))
                  }
                  className={`
                    rounded-lg border p-3 text-left transition-all
                    ${
                      form.pickType === type.value
                        ? "border-accent bg-accent/10"
                        : "border-border hover:border-border-bright"
                    }
                  `}
                >
                  <span
                    className={`text-sm font-medium ${form.pickType === type.value ? "text-accent" : "text-text"}`}
                  >
                    {type.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* ── 3. Valor del pronóstico ────────────────────────────── */}
          <div
            className={`rounded-card bg-bg-card border border-border p-5 transition-opacity ${!form.pickType ? "opacity-40 pointer-events-none" : ""}`}
          >
            <h2 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-accent text-bg text-xs flex items-center justify-center font-bold">
                3
              </span>
              ¿Qué pronósticas?
            </h2>
            {currentPickType && (
              <div className="flex flex-wrap gap-3">
                {currentPickType.values.map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setForm((f) => ({ ...f, pickValue: val }))}
                    className={`
                      rounded-pill border px-4 py-2 text-sm font-medium transition-all
                      ${
                        form.pickValue === val
                          ? "border-accent bg-accent text-bg"
                          : "border-border text-text-muted hover:border-accent hover:text-accent"
                      }
                    `}
                  >
                    {val}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* ── 4. Cuota y stake ───────────────────────────────────── */}
          <div
            className={`rounded-card bg-bg-card border border-border p-5 transition-opacity ${!form.pickValue ? "opacity-40 pointer-events-none" : ""}`}
          >
            <h2 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-accent text-bg text-xs flex items-center justify-center font-bold">
                4
              </span>
              Cuota y stake
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {/* Cuota */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-muted">
                  Cuota
                </label>
                <input
                  type="number"
                  step="0.01"
                  min="1.01"
                  max="1000"
                  required
                  placeholder="ej: 2.10"
                  value={form.odds}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, odds: e.target.value }))
                  }
                  className="
                    rounded-lg bg-bg border border-border px-4 py-2.5
                    text-sm text-text placeholder:text-text-faint tabular
                    focus:outline-none focus:border-accent transition-colors
                  "
                />
              </div>

              {/* Stake */}
              <div className="flex flex-col gap-1.5">
                <label className="text-xs font-medium text-text-muted">
                  Stake:{" "}
                  <span className="text-accent font-bold">{form.stake}u</span>
                </label>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="1"
                  value={form.stake}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, stake: Number(e.target.value) }))
                  }
                  className="w-full accent-accent mt-2"
                />
                <div className="flex justify-between text-xs text-text-faint">
                  <span>1u (bajo)</span>
                  <span>10u (alto)</span>
                </div>
              </div>
            </div>

            {/* Potencial */}
            {form.odds && form.stake && parseFloat(form.odds) > 1 && (
              <div className="mt-4 rounded-lg bg-bg border border-border px-4 py-3 flex items-center justify-between animate-fade-in">
                <span className="text-xs text-text-muted">
                  Ganancia potencial
                </span>
                <span className="text-sm font-bold text-accent tabular">
                  +{(form.stake * (parseFloat(form.odds) - 1)).toFixed(2)}u
                </span>
              </div>
            )}
          </div>

          {/* ── 5. Análisis y configuración ────────────────────────── */}
          <div
            className={`rounded-card bg-bg-card border border-border p-5 transition-opacity ${!form.pickValue ? "opacity-40 pointer-events-none" : ""}`}
          >
            <h2 className="text-sm font-semibold text-text mb-4 flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-accent text-bg text-xs flex items-center justify-center font-bold">
                5
              </span>
              Análisis y visibilidad
            </h2>

            {/* Análisis */}
            <div className="flex flex-col gap-1.5 mb-4">
              <label className="text-xs font-medium text-text-muted">
                Análisis <span className="text-text-faint">(opcional)</span>
              </label>
              <textarea
                rows={3}
                maxLength={500}
                placeholder="Explica tu razonamiento... ej: El local lleva 5 victorias seguidas en casa y el visitante viene de 3 derrotas."
                value={form.analysis}
                onChange={(e) =>
                  setForm((f) => ({ ...f, analysis: e.target.value }))
                }
                className="
                  rounded-lg bg-bg border border-border px-4 py-2.5
                  text-sm text-text placeholder:text-text-faint resize-none
                  focus:outline-none focus:border-accent transition-colors
                "
              />
              <p className="text-xs text-text-faint text-right">
                {form.analysis.length}/500
              </p>
            </div>

            {/* Premium toggle */}
            <button
              type="button"
              onClick={() =>
                setForm((f) => ({ ...f, isPremium: !f.isPremium }))
              }
              className={`
                w-full flex items-center justify-between rounded-lg border p-4 transition-all
                ${
                  form.isPremium
                    ? "border-warn/30 bg-warn/5"
                    : "border-border hover:border-border-bright"
                }
              `}
            >
              <div className="text-left">
                <p
                  className={`text-sm font-medium ${form.isPremium ? "text-warn" : "text-text"}`}
                >
                  ⭐ Pick premium
                </p>
                <p className="text-xs text-text-muted mt-0.5">
                  Solo tus suscriptores verán el análisis completo
                </p>
              </div>
              <div
                className={`
                w-10 h-6 rounded-full transition-colors relative flex-shrink-0
                ${form.isPremium ? "bg-warn" : "bg-bg border border-border"}
              `}
              >
                <div
                  className={`
                  absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-transform
                  ${form.isPremium ? "translate-x-4" : "translate-x-0.5"}
                `}
                />
              </div>
            </button>
          </div>

          {/* ── Resumen antes de publicar ──────────────────────────── */}
          {form.fixture && form.pickType && form.pickValue && form.odds && (
            <div className="rounded-card bg-accent/5 border border-accent/20 p-5 animate-fade-in">
              <p className="text-xs font-semibold text-accent uppercase tracking-wider mb-3">
                Resumen del pick
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-text-muted text-xs">Partido</p>
                  <p className="text-text font-medium">
                    {form.fixture.homeTeam} vs {form.fixture.awayTeam}
                  </p>
                </div>
                <div>
                  <p className="text-text-muted text-xs">Liga</p>
                  <p className="text-text font-medium">{form.fixture.league}</p>
                </div>
                <div>
                  <p className="text-text-muted text-xs">Pronóstico</p>
                  <p className="text-text font-medium">
                    {form.pickType} · {form.pickValue}
                  </p>
                </div>
                <div>
                  <p className="text-text-muted text-xs">Cuota / Stake</p>
                  <p className="text-text font-medium tabular">
                    {form.odds} · {form.stake}u
                  </p>
                </div>
              </div>
              <p className="text-xs text-text-muted mt-3 border-t border-accent/10 pt-3">
                🔒 Una vez publicado, el timestamp quedará sellado y no podrás
                modificar el pick.
              </p>
            </div>
          )}

          {/* ── Submit ─────────────────────────────────────────────── */}
          <button
            type="submit"
            disabled={
              submitting ||
              !form.fixture ||
              !form.pickType ||
              !form.pickValue ||
              !form.odds
            }
            className="
              rounded-pill bg-accent py-3 text-sm font-semibold text-bg
              hover:bg-accent-dim transition-colors
              disabled:opacity-40 disabled:cursor-not-allowed
            "
          >
            {submitting ? "Publicando..." : "⭐ Publicar pick"}
          </button>
        </form>
      </div>
    </main>
  );
}
