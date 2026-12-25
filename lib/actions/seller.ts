"use server"

import { apiFetch, publicFetch } from "@/lib/helpers/api-fetch"
import type {
  CreateSellerApplicationResult,
  PublicSeller,
  SellerApplication,
  SellerApplicationInput,
} from "@/lib/types/sellerTypes"

/** Submits a seller application (POST /seller-applications). */
export async function createSellerApplication(
  input: SellerApplicationInput
): Promise<CreateSellerApplicationResult> {
  try {
    const response = await apiFetch("/seller-applications", {
      method: "POST",
      body: JSON.stringify(input),
    })
    const data = await response.json().catch(() => null)

    if (!response.ok || !data?.application) {
      return { error: data?.message ?? "Could not submit your application." }
    }
    return { application: data.application }
  } catch {
    return { error: "Could not reach the server. Please try again." }
  }
}

/** Loads the signed-in user's application (GET /seller-applications/me), or null if none. */
export async function getMySellerApplication(): Promise<SellerApplication | null> {
  try {
    const response = await apiFetch("/seller-applications/me")
    if (!response.ok) return null
    const data = await response.json()
    return data.application ?? null
  } catch {
    return null
  }
}

/** Loads a seller's public profile (GET /sellers/:id, no login). Null when it does not exist. */
export async function getPublicSeller(
  id: string
): Promise<PublicSeller | null> {
  const response = await publicFetch(`/sellers/${encodeURIComponent(id)}`)
  if (response.status === 404) return null
  if (!response.ok) throw new Error("Could not load the seller.")
  const { seller } = await response.json()
  return seller
}
