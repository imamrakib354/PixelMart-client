// Types for the shared product image and the homepage creators.

/** Image reference as returned by the API (`Image` schema). */
export type ImageRef = {
  url: string
  width?: number
  height?: number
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
  /** Demo-only decorative cover for the creator card. */
  coverImage: string
}
