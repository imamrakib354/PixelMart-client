import { headers } from "next/headers"

import { auth } from "@/lib/auth"

/** Base URL of the Express API (server-side only; defaults to the local API). */
const API_BASE_URL = process.env.API_BASE_URL ?? "http://localhost:5000"

/** Gets a short-lived JWT for the signed-in user (null when nobody is signed in). */
async function getToken() {
  try {
    const result = await auth.api.getToken({ headers: await headers() })
    return result?.token ?? null
  } catch {
    return null
  }
}

/** Fetch for public Express routes: no login needed, nothing extra is sent. */
export async function publicFetch(path: string, init: RequestInit = {}) {
  return fetch(`${API_BASE_URL}/api/v1${path}`, { ...init, cache: "no-store" })
}

/**
 * Fetch for protected Express routes. Sends the signed-in user's JWT in the Authorization header;
 * Express verifies it, so the browser never sends a user id or role.
 */
export async function apiFetch(path: string, init: RequestInit = {}) {
  const token = await getToken()

  return fetch(`${API_BASE_URL}/api/v1${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  })
}
