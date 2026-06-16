import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden border-b border-border">
      {/* Fondo con gradiente sutil */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 via-bg to-bg pointer-events-none" />

      {/* Grid decorativo de fondo */}
      <div
        className="absolute inset-0 pointer-events-none opacity-5"
        style={{
          backgroundImage: `
            linear-gradient(#00D4AA 1px, transparent 1px),
            linear-gradient(90deg, #00D4AA 1px, transparent 1px)
          `,
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-20 md:py-32">
        <div className="max-w-3xl">
          {/* Tag de credibilidad */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-pill border border-accent/20 bg-accent/10 px-4 py-1.5">
            <span className="text-accent text-sm">⭐</span>
            <span className="text-sm font-medium text-accent">
              El primer marketplace de tipsters verificados en Latam
            </span>
          </div>

          {/* Título principal */}
          <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-text md:text-6xl">
            Pronósticos que{" "}
            <span className="relative">
              <span className="text-accent">no mienten</span>
              {/* Línea decorativa bajo el texto */}
              <svg
                className="absolute -bottom-1 left-0 w-full"
                viewBox="0 0 200 8"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 6 Q50 0 100 4 Q150 8 200 2"
                  stroke="#00D4AA"
                  strokeWidth="2"
                  fill="none"
                  opacity="0.4"
                />
              </svg>
            </span>
          </h1>

          {/* Subtítulo */}
          <p className="mb-10 text-lg text-text-muted leading-relaxed max-w-xl">
            Cada pronóstico se registra{" "}
            <strong className="text-text">antes del partido</strong> y se
            verifica automáticamente. Sin ediciones, sin trampas. Solo
            estadísticas reales.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-4">
            <Link
              href="/auth/register"
              className="rounded-pill bg-accent px-8 py-3 font-semibold text-bg hover:bg-accent-dim transition-colors shadow-accent-glow"
            >
              Empezar gratis
            </Link>
            <Link
              href="#ranking"
              className="rounded-pill border border-border px-8 py-3 font-medium text-text-muted hover:border-accent hover:text-accent transition-colors"
            >
              Ver el ranking →
            </Link>
          </div>

          {/* Stats de credibilidad */}
          <div className="mt-12 flex flex-wrap gap-8">
            {[
              { value: "100%", label: "Picks verificados automáticamente" },
              { value: "Gratis", label: "Para seguir tipsters" },
              { value: "Latam", label: "Colombia · México · Argentina" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-2xl font-bold text-accent tabular">
                  {stat.value}
                </p>
                <p className="text-sm text-text-muted">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
