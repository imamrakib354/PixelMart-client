import { cookies } from "next/headers"

/** Base URL of the Express API (server-side only; defaults to the local API). */
const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:5000"

/**
 * Server-side fetch to the Express API that forwards the visitor's Better Auth session cookie.
 * The API checks that cookie with Better Auth, so the browser never sends a user id or role.
 */
export async function apiFetch(path: string, init: RequestInit = {}) {
  const cookieHeader = (await cookies()).toString()

  return fetch(`${API_BASE_URL}/api/v1${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      cookie: cookieHeader,
    },
  })
}
