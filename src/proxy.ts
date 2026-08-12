import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // 1. Define ONLY the valid public marketing routes for your public website
  const publicRoutes = [
    "/",
    "/about",
    "/services",
    "/blog",
    "/contact",
    "/signup",
  ];

  // Check if the requested URL matches a valid public page or subpath (e.g. /blog/article-slug)
  const isPublicRoute = publicRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  // 2. EXCLUDE static assets so Next.js scripts, images, and styles load normally
  const isStaticAsset =
    pathname.startsWith("/_next/") ||
    pathname.startsWith("/images/") ||
    pathname.startsWith("/fonts/") ||
    pathname === "/favicon.ico";

  if (isStaticAsset) {
    return NextResponse.next();
  }

  // 3. The Fallback Guard:
  // If a visitor tries to access any unmapped or "wrong" URL (like /dashboard, /login, or a typo)
  // Cleanly redirect them straight back to your homepage!
  if (!isPublicRoute) {
    return NextResponse.redirect(new URL("/", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api).*)"],
};
