import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Paleta PickVerso ──────────────────────
        bg: {
          DEFAULT: "#0F1923",
          card: "#1A2E3B",
          hover: "#1F3647",
        },
        accent: {
          DEFAULT: "#00D4AA",
          dim: "#00A882",
          glow: "rgba(0, 212, 170, 0.15)",
        },
        danger: {
          DEFAULT: "#FF4D4D",
          dim: "#CC3D3D",
          glow: "rgba(255, 77, 77, 0.15)",
        },
        warn: {
          DEFAULT: "#F5A623",
        },
        text: {
          DEFAULT: "#F5F7FA",
          muted: "#8899AA",
          faint: "#4A5568",
        },
        border: {
          DEFAULT: "#1F3647",
          bright: "#2D4A60",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      fontSize: {
        // Escala tipográfica para stats y datos
        "stat-xl": ["2.5rem", { lineHeight: "1", fontWeight: "700" }],
        "stat-lg": ["1.75rem", { lineHeight: "1", fontWeight: "700" }],
        "stat-md": ["1.25rem", { lineHeight: "1", fontWeight: "600" }],
      },
      borderRadius: {
        card: "12px",
        pill: "9999px",
      },
      boxShadow: {
        card: "0 1px 3px rgba(0,0,0,0.4)",
        "card-hover": "0 4px 16px rgba(0,0,0,0.5)",
        "accent-glow": "0 0 20px rgba(0, 212, 170, 0.2)",
      },
      animation: {
        "fade-in": "fadeIn 0.3s ease-out",
        "slide-up": "slideUp 0.3s ease-out",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
