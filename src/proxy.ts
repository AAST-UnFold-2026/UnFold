// src/middleware.ts
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { getDashboardRoute } from "@/lib/routes";

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = req.nextUrl;

  // Pages only for non-logged-in users
  const authPages = ["/login", "/register", "/forgetPass"];
  const isProtectedArea = pathname.startsWith("/student") || pathname.startsWith("/company");

  // Redirect logged-in users away from auth pages
  if (authPages.includes(pathname) && token) {
    return NextResponse.redirect(new URL(getDashboardRoute(token.role as string), req.url));
  }

  // Redirect non-logged-in users from protected pages
  if (!token && isProtectedArea) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // Otherwise, continue
  return NextResponse.next();
}

// Apply middleware only to relevant routes
export const config = {
  matcher: [
    "/student/:path*",
    "/company/:path*",
    "/login",
    "/register",
    "/forgetPass",
  ],
};