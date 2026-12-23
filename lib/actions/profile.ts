"use server"

// Express reads the user's id and role from the JWT, so neither is ever sent from here.
import { apiFetch } from "@/lib/helpers/api-fetch"
import type { ActionResult } from "@/lib/types/productTypes"
import type { ProfileInput, UserProfile } from "@/lib/types/profileTypes"

const NETWORK_ERROR = "Could not reach the server. Please try again."

/** Loads the phone and bio of the signed-in user (GET /users/me). */
export async function getMyProfile(): Promise<ActionResult<UserProfile>> {
  try {
    const response = await apiFetch("/users/me")
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.user) {
      return { error: data?.message ?? "Could not load your profile." }
    }
    return { phone: data.user.phone, bio: data.user.bio }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Saves the signed-in user's profile (PATCH /users/me). */
export async function updateMyProfile(
  input: ProfileInput
): Promise<{ error?: string }> {
  try {
    const response = await apiFetch("/users/me", {
      method: "PATCH",
      body: JSON.stringify(input),
    })
    if (response.ok) return {}
    const data = await response.json().catch(() => null)
    return { error: data?.message ?? "Could not update your profile." }
  } catch {
    return { error: NETWORK_ERROR }
  }
}
