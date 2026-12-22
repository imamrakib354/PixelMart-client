"use server"

// One request per dashboard. Express reads the signed-in user from the JWT, so no user id is sent.
import { apiFetch } from "@/lib/helpers/api-fetch"
import { toQueryString } from "@/lib/helpers/query-string"
import type {
  AdminDashboard,
  BuyerDashboard,
  SellerDashboard,
} from "@/lib/types/dashboardTypes"
import type { ActionResult } from "@/lib/types/productTypes"

async function getDashboard<T>(path: string): Promise<ActionResult<T>> {
  try {
    const response = await apiFetch(`/dashboard/${path}`)
    const data = await response.json().catch(() => null)
    if (!response.ok || !data)
      return { error: data?.message ?? "Could not load the dashboard." }
    return data
  } catch {
    return { error: "Could not reach the server. Please try again." }
  }
}

export async function getAdminDashboard(query: { months?: string }) {
  return getDashboard<AdminDashboard>(`admin${toQueryString(query)}`)
}

export async function getSellerDashboard(query: {
  months?: string
  productId?: string
}) {
  return getDashboard<SellerDashboard>(`seller${toQueryString(query)}`)
}

export async function getBuyerDashboard() {
  return getDashboard<BuyerDashboard>("buyer")
}
