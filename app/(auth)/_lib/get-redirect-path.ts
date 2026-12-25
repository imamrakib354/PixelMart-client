/**
 * Where to go after signing in or registering: the `?redirect=` path if it is a safe internal
 * path, otherwise /dashboard, which opens the dashboard of the user's role. Only paths like "/become-a-seller" are accepted, so links such as
 * "//evil.com", "/\evil.com" or "https://evil.com" can never send the user to another site.
 * Browser only (reads the current URL); call it inside event handlers.
 */
export function getRedirectPath(): string {
  const value = new URLSearchParams(window.location.search).get("redirect")
  return value && /^\/(?![/\\])[^\\\r\n]*$/.test(value) ? value : "/dashboard"
}
