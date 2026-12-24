import { cache } from "react"

import { apiFetch } from "@/lib/helpers/api-fetch"
import type { HomeProduct } from "@/lib/types/productTypes"

type Recommended = {
  /** True for a buyer who bought or searched for something; otherwise these are popular products. */
  personal: boolean
  products: HomeProduct[]
}

/** Up to twelve picks, best first (GET /recommendations). `cache` shares them within one page. */
export const getRecommended = cache(async (): Promise<Recommended> => {
  try {
    const response = await apiFetch("/recommendations")
    if (response.ok) return await response.json()
  } catch {
    // The API cannot be reached: the page shows its other sections.
  }
  return { personal: false, products: [] }
})
