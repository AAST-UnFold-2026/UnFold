// src/proxy.ts
import { NextRequest, NextResponse } from "next/server";
import { getToken } from "next-auth/jwt";
import { getDashboardRoute } from "@/lib/routes";

export async function proxy(req: NextRequest) {
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const path = req.nextUrl.pathname;

  // Public paths that do not require authentication
  const isPublicPath = 
    path === "/" || 
    path.startsWith("/login") || 
    path.startsWith("/register") || 
    path.startsWith("/forget-pass") ||
    path.startsWith("/reset-password") ||
    path.startsWith("/about") || 
    path.startsWith("/contact") ||
    path.startsWith("/stay-tuned") ||
    path.startsWith("/ai-checker") || // Auth gated inline — LoginGate handles locked state
    path.startsWith("/api") || 
    path.startsWith("/_next") ||
    path.match(/\.\w+$/); // Match files with extensions

  // Redirect non-logged-in users from protected pages
  if (!token) {
    if (!isPublicPath) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
    return NextResponse.next();
  }

  // Redirect logged-in users away from auth pages
  const authPages = ["/login", "/register", "/forget-pass", "/reset-password"];
  if (authPages.includes(path)) {
    return NextResponse.redirect(new URL(getDashboardRoute(token.role as string), req.url));
  }

  const role = token.role;

  // Admin has no restrictions
  if (role === "admin") {
    return NextResponse.next();
  }

  // Student restriction: cannot access company or admin routes
  if (role === "student" && (path.startsWith("/company") || path.startsWith("/admin"))) {
    return NextResponse.redirect(new URL("/student/dashboard", req.url));
  }

  // Company roles restriction: cannot access student or admin routes, EXCEPT for student profiles and mission details
  if ((role === "company" || role === "company_member") && (path.startsWith("/student") || path.startsWith("/admin"))) {
    const isAllowedStudentPath = path.startsWith("/student/profile/") || path.startsWith("/student/tasks-details");
    if (!isAllowedStudentPath) {
      return NextResponse.redirect(new URL("/company/dashboard", req.url));
    }
  }

  return NextResponse.next();
}

// Apply proxy strictly to all paths except the internal assets and favicon
export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico).*)"
  ],
};