"use server"

import { apiFetch } from "@/lib/helpers/api-fetch"
import type {
  CreateSellerApplicationResult,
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
