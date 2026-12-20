// Product types for public marketplace cards. Shapes follow the `ProductCard` and
// `FeaturedSeller` schemas in docs/api/openapi.yaml so API data can replace the demo fixtures.

/** Image reference as returned by the API (`Image` schema). */
export type ImageRef = {
  url: string
  width?: number
  height?: number
}

/** Category label shown on a product card. */
export type ProductCategory = {
  name: string
  slug: string
}

/** Seller summary embedded in a product card. */
export type ProductSeller = {
  storeName: string
  storeSlug: string
  /** Demo-only for now: the API `ProductCard` does not return a seller image yet. */
  image?: string | null
}

/** Public product card (API `ProductCard`). Prices are integer paisa (BDT × 100). */
export type ProductCardData = {
  id: string
  slug: string
  name: string
  thumbnail: ImageRef
  category: ProductCategory
  pricePaisa: number
  /** Discounted price, or null when the product is not discounted. */
  discountPricePaisa: number | null
  /** What the buyer pays: the discount price when present, else the regular price. */
  effectivePricePaisa: number
  seller: ProductSeller
  ratingAverage: number
  ratingCount: number
  totalSales?: number
}

/** A trending product always carries its sales count. */
export type TrendingProductData = ProductCardData & { totalSales: number }

/** Demo fixture: a product card plus the moderation and featuring flags the real API applies. */
export type DemoProduct = ProductCardData & {
  status: "approved" | "pending" | "rejected"
  isFeatured: boolean
  totalSales: number
}

/** Featured seller (API `FeaturedSeller`). */
export type FeaturedSellerData = {
  sellerId: string
  storeName: string
  storeSlug: string
  displayName: string
  image: string | null
  publicProductCount: number
  unitsSold: number
  ratingAverage: number | null
  /** Demo-only decorative cover for the creator card. */
  coverImage: string
}
