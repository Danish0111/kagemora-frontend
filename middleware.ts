import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {

    const token = request.cookies.get("jwt");

    const protectedRoutes = [
        "/home",
        "/search",
        "/anime",
        "/profile",
        "/watchlist"
    ];

    const isProtected = protectedRoutes.some(route =>
        request.nextUrl.pathname.startsWith(route)
    );

    if (isProtected && !token) {
        return NextResponse.redirect(
            new URL(
                "/login",
                request.url
            )
        );
    }

    return NextResponse.next();
}

export const config = {
  matcher: [
    "/home/:path*",
    "/search/:path*",
    "/profile/:path*",
    "/watchlist/:path*",
    "/anime/:path*",
  ],
};