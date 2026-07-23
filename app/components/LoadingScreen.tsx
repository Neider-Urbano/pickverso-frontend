"use client";

// Core
import { ThinkingOrb } from "thinking-orbs";

interface LoadingScreenProps {
  text?: string;
}

export default function LoadingScreen({
  text = "Cargando...",
}: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center gap-2 transition-all duration-300">
      <ThinkingOrb
        size={64}
        speed={1.5}
        paused={false}
        state="solving"
        aria-label={text}
      />

      <p className="text-sm font-medium text-text-muted tracking-wide animate-pulse">
        {text}
      </p>
    </div>
  );
}
