"use client";

// Core
import Link from "next/link";
import { useMemo } from "react";
import { usePathname } from "next/navigation";

// Utilities
import { HIDDEN_NAVBAR_PREFIXES } from "@/lib/utils/routes.utils";

const Footer = () => {
  const pathname = usePathname();

  const isHiddenNavbarRoute = useMemo(
    () => HIDDEN_NAVBAR_PREFIXES.some((prefix) => pathname.startsWith(prefix)),
    [pathname],
  );

  if (isHiddenNavbarRoute) {
    return null;
  }

  return (
    <div className="w-full px-8 py-10">
      <div className="mx-auto max-w-6xl flex items-center justify-between">
        <span className="text-[11px] text-text-faint">
          © 2026 PickVerso. La transparencia en el juego.
        </span>
        <div className="flex items-center gap-4">
          <Link
            href="/privacy"
            className="text-[11px] text-text-faint hover:text-text-muted transition-colors"
          >
            Privacidad
          </Link>
          <Link
            href="/terms"
            className="text-[11px] text-text-faint hover:text-text-muted transition-colors"
          >
            Términos
          </Link>
          <Link
            href="/security"
            className="text-[11px] text-text-faint hover:text-text-muted transition-colors"
          >
            Seguridad
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
