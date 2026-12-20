// Types for the seller Add Product flow (lib/actions/product.ts and the Add Product form).

/** Active category shown in the Add Product dropdown. */
export type Category = {
  id: string
  name: string
  slug: string
}

/** One-time permission to upload a ZIP straight to the private bucket. */
export type ProductUploadUrl = {
  storageKey: string
  token: string
}

/** Values sent to the API when a product is created. Money is integer paisa. */
export type ProductPayload = {
  categoryId: string
  name: string
  shortDescription: string
  fullDescription: string
  thumbnailUrl: string
  previewImages: string[]
  pricePaisa: number
  discountPricePaisa?: number
  tags: string[]
  storageKey: string
  fileName: string
}

/** Server actions return either their data or an error message. */
export type ActionResult<T> = ({ error?: undefined } & T) | { error: string }
