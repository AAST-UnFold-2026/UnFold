// Helpers to store / read / remove the JWT token via a client-accessible cookie.
// The cookie is SET server-side (via /api/auth/token) but does not carry the
// HttpOnly flag, allowing client-side JS to retrieve it via document.cookie.
// This is necessary because frontend services call the backend API (on a different port/origin)
// and must manually attach the Authorization header.

const COOKIE_NAME = "auth_token";

/**
 * Set the token via the server-side route.
 * Falls back to a no-op if called in a non-browser context.
 */
export async function setTokenCookie(token: string): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    await fetch("/api/auth/token", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ token }),
    });
  } catch (err) {
    console.error("[auth] Failed to set token cookie:", err);
  }
}

/**
 * Read the token from cookies (client-side).
 * This helper retrieves the cookie via document.cookie to manually attach Authorization headers.
 */
export function getTokenCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

/**
 * Remove the token via the server-side route so the HttpOnly flag is respected.
 */
export async function removeTokenCookie(): Promise<void> {
  if (typeof window === "undefined") return;
  try {
    await fetch("/api/auth/token", { method: "DELETE" });
  } catch (err) {
    console.error("[auth] Failed to remove HttpOnly token cookie:", err);
  }
}
