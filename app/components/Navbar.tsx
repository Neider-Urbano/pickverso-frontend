"use client";

// Core
import Link from "next/link";
import { LogOut } from "lucide-react";
import { useMemo, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

// Context
import { useAuth } from "@/lib/auth-context";
import { HIDDEN_NAVBAR_PREFIXES } from "@/lib/utils/routes.utils";

// Components
import CompanyLogo from "./CompanyLogo";
import { Role } from "@/lib/api/AuthApi";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { user, logout, isAuth, hasRole } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { href: "/", label: "Ranking", onlyGuest: true },
    { href: "/matches", label: "Matches", protected: true },
    { href: "/ranking", label: "Ranking", protected: true },
    { href: "/tipsters", label: "Tipsters", protected: true },
    {
      href: "/picks",
      label: "Picks",
      allowedRoles: [Role.BETTOR],
    },
    { href: "/feed", label: "Mi Feed", protected: true },
    {
      href: "/picks/new",
      label: "Publicar pick",
      allowedRoles: [Role.TIPSTER],
    },
  ];

  const visibleLinks = navLinks.filter((link) => {
    if (link.onlyGuest) return !isAuth;
    if (link.protected) return isAuth;
    if (link.allowedRoles && link.allowedRoles.length > 0)
      return hasRole(link.allowedRoles);
    return true;
  });

  const isHiddenNavbarRoute = useMemo(
    () => HIDDEN_NAVBAR_PREFIXES.some((prefix) => pathname.startsWith(prefix)),
    [pathname],
  );

  if (isHiddenNavbarRoute) {
    return null;
  }

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur-sm">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <CompanyLogo logoClassName="24" textClassName="text-md" />

          {/* Links — desktop */}
          <div className="hidden items-center gap-6 md:flex">
            {visibleLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`relative pb-1 text-sm font-medium transition-colors hover:text-accent ${
                  pathname === link.href
                    ? "text-accent after:absolute after:left-0 after:-bottom-[1px] after:h-0.5 after:w-full after:rounded-full after:bg-accent"
                    : "text-text-muted"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          {/* Auth — desktop */}
          <div className="hidden items-center gap-3 md:flex">
            {isAuth ? (
              <div className="flex items-center gap-1 rounded-pill border border-border py-1 pl-1 pr-1.5">
                <Link
                  href={`/profile`}
                  className="group flex items-center gap-2 rounded-pill px-1.5 py-1 transition-colors hover:bg-surface"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent ring-1 ring-accent/30">
                    {user?.username?.[0]?.toUpperCase()}
                  </span>
                  <span className="text-sm font-medium text-text transition-colors group-hover:text-accent">
                    {user?.username}
                  </span>
                </Link>
                <span className="h-5 w-px bg-border" />
                <button
                  onClick={() => {
                    logout();
                    router.push("/");
                  }}
                  aria-label="Salir"
                  title="Salir"
                  className="flex h-7 w-7 items-center justify-center rounded-full text-text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                >
                  <LogOut size={15} strokeWidth={2} />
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
                      href={`/profile`}
                      onClick={() => setMenuOpen(false)}
                      className="flex items-center gap-2"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent/15 text-xs font-bold text-accent ring-1 ring-accent/30">
                        {user?.username?.[0]?.toUpperCase()}
                      </span>
                      <span className="text-sm font-medium text-text">
                        {user?.username}
                      </span>
                    </Link>
                    <button
                      onClick={() => {
                        logout();
                        setMenuOpen(false);
                        router.push("/");
                      }}
                      className="flex items-center gap-2 text-left text-sm text-danger"
                    >
                      <LogOut size={15} strokeWidth={2} />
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
