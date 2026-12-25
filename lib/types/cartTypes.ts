import type { PublicProduct } from "@/lib/types/productTypes"

/** One product in the buyer's cart with its current price (GET /cart). */
export type CartItem = PublicProduct & {
  /** False when the product cannot be bought now, e.g. the seller archived it. */
  available: boolean
}
