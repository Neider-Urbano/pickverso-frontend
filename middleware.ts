import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export const COOKIE_TOKEN_KEY = "cookie_token";
const PUBLIC_ROUTES = ["/", "/auth/login", "/auth/recovery", "/auth/register"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get(COOKIE_TOKEN_KEY)?.value;
  const { pathname } = request.nextUrl;

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (!isPublicRoute && !token) {
    return NextResponse.redirect(new URL("/auth/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next|api|favicon.ico|.*\\..*).*)"],
};
