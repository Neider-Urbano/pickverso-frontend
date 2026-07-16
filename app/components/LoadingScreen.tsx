"use client";

// Core
import { Spinner } from "@nextui-org/react";

interface LoadingScreenProps {
  text?: string;
}

export default function LoadingScreen({
  text = "Cargando...",
}: LoadingScreenProps) {
  return (
    <div className="min-h-screen bg-bg flex flex-col items-center justify-center gap-4 transition-all duration-300">
      <div className="relative flex items-center justify-center">
        <Spinner size="lg" color="primary" />

        <div className="absolute w-12 h-12 rounded-full bg-accent/10 animate-ping" />
      </div>

      <p className="text-sm font-medium text-text-muted tracking-wide animate-pulse">
        {text}
      </p>
    </div>
  );
}
