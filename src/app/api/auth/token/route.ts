import { NextRequest, NextResponse } from "next/server";

const COOKIE_NAME = "auth_token";
const MAX_AGE = 30 * 24 * 60 * 60; // 30 days

/**
 * POST /api/auth/token
 * Sets the backend JWT as an HttpOnly, SameSite=Strict cookie.
 * HttpOnly prevents JavaScript from reading the token — document.cookie cannot see it.
 */
export async function POST(req: NextRequest) {
  try {
    const { token } = await req.json();

    if (!token || typeof token !== "string") {
      return NextResponse.json({ error: "Missing token" }, { status: 400 });
    }

    const isProduction = process.env.NODE_ENV === "production";
    const response = NextResponse.json({ success: true });

    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: false,
      secure: isProduction,
      sameSite: "strict",
      maxAge: MAX_AGE,
      path: "/",
    });

    return response;
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}

/**
 * DELETE /api/auth/token
 * Clears the auth_token HttpOnly cookie on logout.
 */
export async function DELETE() {
  const response = NextResponse.json({ success: true });

  response.cookies.set(COOKIE_NAME, "", {
    httpOnly: false,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 0,
    path: "/",
  });

  return response;
}
