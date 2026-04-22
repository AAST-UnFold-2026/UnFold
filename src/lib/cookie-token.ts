// Helpers to store / read / remove the JWT token in a cookie
// instead of localStorage. This works on both client and server
// (via document.cookie on client, or forwarded cookie header on server).

const COOKIE_NAME = "auth_token";
const MAX_AGE = 30 * 24 * 60 * 60; // 30 days (matches backend token expiry)

/** Set the token cookie (client-side only). */
export function setTokenCookie(token: string) {
  if (typeof document === "undefined") return;
  const secureAttr = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${COOKIE_NAME}=${encodeURIComponent(token)}; path=/; max-age=${MAX_AGE}; SameSite=Strict${secureAttr}`;
}

/** Read the token from cookies (works client-side). */
export function getTokenCookie(): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(
    new RegExp(`(?:^|;\\s*)${COOKIE_NAME}=([^;]*)`)
  );
  return match ? decodeURIComponent(match[1]) : null;
}

/** Remove the token cookie (client-side). */
export function removeTokenCookie() {
  if (typeof document === "undefined") return;
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0`;
}
