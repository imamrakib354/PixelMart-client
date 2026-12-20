import { demoCreators } from "@/lib/data/demo/creators"
import { demoProducts } from "@/lib/data/demo/products"
import type {
  FeaturedSellerData,
  ProductCardData,
  TrendingProductData,
} from "@/lib/types/product"

// Homepage data access. Named after the documented API operations and kept async so the
// demo fixtures can be swapped for real API calls without touching the section components.

/** listFeaturedProducts: up to 6 approved, featured products. */
export async function listFeaturedProducts(
  limit = 6
): Promise<ProductCardData[]> {
  return demoProducts
    .filter((product) => product.status === "approved" && product.isFeatured)
    .slice(0, limit)
}

/** listTrendingProducts: approved products ranked by totalSales (then rating), highest first. */
export async function listTrendingProducts(
  limit = 4
): Promise<TrendingProductData[]> {
  return demoProducts
    .filter((product) => product.status === "approved")
    .sort(
      (a, b) => b.totalSales - a.totalSales || b.ratingAverage - a.ratingAverage
    )
    .slice(0, limit)
}

/** listFeaturedSellers: the sellers highlighted on the homepage. */
export async function listFeaturedSellers(
  limit = 4
): Promise<FeaturedSellerData[]> {
  return demoCreators.slice(0, limit)
}
