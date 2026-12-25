"use server"

// The signed-in buyer's cart. Express reads the buyer from the JWT and saves the cart in MongoDB.
import { apiFetch } from "@/lib/helpers/api-fetch"
import type { CartItem } from "@/lib/types/cartTypes"
import type { ActionResult } from "@/lib/types/productTypes"

const NETWORK_ERROR = "Could not reach the server. Please try again."

/** All products in the cart, newest first (GET /cart). */
export async function getCart(): Promise<ActionResult<{ items: CartItem[] }>> {
  try {
    const response = await apiFetch("/cart")
    const data = await response.json().catch(() => null)
    if (!response.ok || !data?.items) {
      return { error: data?.message ?? "Could not load your cart." }
    }
    return { items: data.items }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Only the product ids: for the sidebar number and the product page (GET /cart/ids). */
export async function getCartIds(): Promise<string[]> {
  try {
    const response = await apiFetch("/cart/ids")
    if (!response.ok) return []
    const { productIds } = await response.json()
    return productIds
  } catch {
    return []
  }
}

async function changeCart(
  path: string,
  init: RequestInit
): Promise<{ error?: string }> {
  try {
    const response = await apiFetch(path, init)
    if (response.ok) return {}
    const data = await response.json().catch(() => null)
    return { error: data?.message ?? "Could not change your cart." }
  } catch {
    return { error: NETWORK_ERROR }
  }
}

export async function addToCart(productId: string) {
  return changeCart("/cart", {
    method: "POST",
    body: JSON.stringify({ productId }),
  })
}

export async function removeFromCart(productId: string) {
  return changeCart(`/cart/${encodeURIComponent(productId)}`, {
    method: "DELETE",
  })
}
