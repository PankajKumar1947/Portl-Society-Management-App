import { NextResponse, type NextRequest } from "next/server";
import { AUTH_STORAGE_KEYS } from "@/lib/auth-storage";

const AUTH_ROUTES = new Set([
  "/login",
  "/register",
  "/verify",
  "/forgot-password",
  "/reset-password",
]);

const PROTECTED_PREFIXES = [
  "/dashboard",
  "/society",
  "/towers",
  "/residents",
  "/guards",
  "/visitors",
  "/amenities",
  "/notices",
  "/polls",
  "/socials",
  "/helpdesk",
  "/complaints",
  "/notifications",
  "/profile",
];

function isProtectedPath(pathname: string): boolean {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const accessToken = request.cookies.get(AUTH_STORAGE_KEYS.accessToken)?.value;
  const isSocietyCreated =
    request.cookies.get(AUTH_STORAGE_KEYS.isSocietyCreated)?.value === "true";

  if (isProtectedPath(pathname)) {
    if (!accessToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (!isSocietyCreated) {
      return NextResponse.redirect(
        new URL("/onboarding/setup-society", request.url),
      );
    }
    return NextResponse.next();
  }

  if (pathname.startsWith("/onboarding")) {
    if (!accessToken) {
      return NextResponse.redirect(new URL("/login", request.url));
    }
    if (isSocietyCreated) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }
    return NextResponse.next();
  }

  if (AUTH_ROUTES.has(pathname) && accessToken) {
    return NextResponse.redirect(
      new URL(
        isSocietyCreated ? "/dashboard" : "/onboarding/setup-society",
        request.url,
      ),
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/society/:path*",
    "/towers/:path*",
    "/residents/:path*",
    "/guards/:path*",
    "/visitors/:path*",
    "/amenities/:path*",
    "/notices/:path*",
    "/polls/:path*",
    "/socials/:path*",
    "/helpdesk/:path*",
    "/complaints/:path*",
    "/notifications/:path*",
    "/profile/:path*",
    "/onboarding/:path*",
    "/login",
    "/register",
    "/verify",
    "/forgot-password",
    "/reset-password",
  ],
};
