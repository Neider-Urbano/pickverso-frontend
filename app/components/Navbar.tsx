"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

export default function Navbar() {
  const pathname = usePathname();
  const { user, logout, isAuth, isTipster } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Ranking" },
    { href: "/feed", label: "Mi Feed", protected: true },
    { href: "/picks/new", label: "Publicar pick", onlyTipster: true },
  ];

  const visibleLinks = navLinks.filter((link) => {
    if (link.onlyTipster) return isTipster;
    if (link.protected) return isAuth;
    return true;
  });

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            {/* Estrella SVG — concepto de logo elegido */}
            <svg
              width="28"
              height="28"
              viewBox="0 0 28 28"
              className="text-accent transition-transform group-hover:scale-110"
            >
              <polygon
                points="14,2 17,10 26,10 19,15.5 21.5,24 14,19 6.5,24 9,15.5 2,10 11,10"
                fill="currentColor"
              />
            </svg>
            <span className="text-lg font-bold tracking-tight">
              Pick<span className="text-accent">Verso</span>
            </span>
          </Link>

          {/* Links — desktop */}
          <div className="hidden items-center gap-6 md:flex">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-accent ${
                  pathname === link.href ? "text-accent" : "text-text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Auth — desktop */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuth ? (
              <div className="flex items-center gap-3">
                <Link
                  href={`/tipsters/${user?.username}`}
                  className="text-sm font-medium text-text-muted hover:text-accent transition-colors"
                >
                  @{user?.username}
                </Link>
                <button
                  onClick={logout}
                  className="rounded-pill border border-border px-4 py-1.5 text-sm text-text-muted hover:border-danger hover:text-danger transition-colors"
                >
                  Salir
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/auth/login"
                  className="text-sm font-medium text-text-muted hover:text-accent transition-colors"
                >
                  Ingresar
                </Link>
                <Link
                  href="/auth/register"
                  className="rounded-pill bg-accent px-4 py-1.5 text-sm font-semibold text-bg hover:bg-accent-dim transition-colors"
                >
                  Registrarse
                </Link>
              </div>
            )}
          </div>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="flex flex-col gap-1.5 p-2 md:hidden"
          >
            <span
              className={`block h-0.5 w-5 bg-text transition-transform ${menuOpen ? "translate-y-2 rotate-45" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-text transition-opacity ${menuOpen ? "opacity-0" : ""}`}
            />
            <span
              className={`block h-0.5 w-5 bg-text transition-transform ${menuOpen ? "-translate-y-2 -rotate-45" : ""}`}
            />
          </button>
        </div>

        {/* Menú mobile */}
        {menuOpen && (
          <div className="animate-fade-in border-t border-border py-4 md:hidden">
            <div className="flex flex-col gap-4">
              {visibleLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium transition-colors hover:text-accent ${
                    pathname === link.href ? "text-accent" : "text-text-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-2 flex flex-col gap-3 border-t border-border pt-4">
                {isAuth ? (
                  <>
                    <Link
                      href={`/tipsters/${user?.username}`}
                      onClick={() => setMenuOpen(false)}
                      className="text-sm text-text-muted"
                    >
                      @{user?.username}
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                      }}
                      className="text-left text-sm text-danger"
                    >
                      Cerrar sesión
                    </button>
                  </>
                ) : (
                  <>
                    <Link
                      href="/auth/login"
                      onClick={() => setMenuOpen(false)}
                      className="text-sm text-text-muted"
                    >
                      Ingresar
                    </Link>
                    <Link
                      href="/auth/register"
                      onClick={() => setMenuOpen(false)}
                      className="text-sm font-semibold text-accent"
                    >
                      Registrarse
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
