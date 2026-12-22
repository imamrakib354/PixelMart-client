import { getPublicProducts } from "@/lib/actions/product"
import { demoCreators } from "@/lib/data/demo/creators"
import type { FeaturedSellerData } from "@/lib/types/product"
import type { PublicProduct } from "@/lib/types/productTypes"

// Homepage data. The products come from the API (approved products only); the creators are still
// demo data. A section without products is not shown.

/** The best rated products. */
export async function listFeaturedProducts(
  limit = 6
): Promise<PublicProduct[]> {
  const result = await getPublicProducts({ sort: "top-rated" }, limit)
  return result.error === undefined ? result.products : []
}

/** The products with the most verified sales. */
export async function listTrendingProducts(
  limit = 4
): Promise<PublicProduct[]> {
  const result = await getPublicProducts({ sort: "best-selling" }, limit)
  return result.error === undefined ? result.products : []
}

/** The sellers highlighted on the homepage. */
export async function listFeaturedSellers(
  limit = 4
): Promise<FeaturedSellerData[]> {
  return demoCreators.slice(0, limit)
}
