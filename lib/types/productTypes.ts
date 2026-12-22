// Types for the seller Add Product flow and the public Explore page (lib/actions/product.ts).

/** Product file formats a seller can upload. */
export type ProductFileType = "zip" | "pdf" | "fig" | "psd" | "pptx"

/** Active category shown in the Add Product dropdown. */
export type Category = {
  id: string
  name: string
  slug: string
}

/** One-time permission to upload the product file straight to the private bucket. */
export type ProductUploadUrl = {
  storageKey: string
  token: string
  /** Content type the upload must use (decided by the API from the file type). */
  contentType: string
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

/** One approved product on the public Explore page (GET /products). Money is integer paisa. */
export type PublicProduct = {
  id: string
  name: string
  thumbnailUrl: string
  category: { name: string; slug: string }
  seller: { name: string; image: string | null }
  pricePaisa: number
  /** Set only when the product has a real discount. */
  discountPricePaisa: number | null
  fileType: ProductFileType
  averageRating: number
  totalReviews: number
  createdAt: string
}

/** A page of public products with the matching total. */
export type PublicProductsResult = {
  products: PublicProduct[]
  total: number
  page: number
  limit: number
  totalPages: number
}

/** Explore query as read from the URL (empty string = not set). Prices are in BDT. */
export type PublicProductsQuery = {
  search: string
  category: string
  minPrice: string
  maxPrice: string
  rating: string
  fileType: string
  sort: string
  page: string
}

/** One customer review (reviews are not saved in the database yet). */
export type ProductReview = {
  id: string
  name: string
  image: string | null
  rating: number
  comment: string
  createdAt: string
}

/** One approved product on the Product Details page (GET /products/:id). */
export type ProductDetails = {
  id: string
  name: string
  category: { name: string; slug: string }
  shortDescription: string
  fullDescription: string
  thumbnailUrl: string
  previewImages: string[]
  pricePaisa: number
  discountPricePaisa: number | null
  seller: { id: string; name: string; image: string | null; products: number }
  averageRating: number
  totalReviews: number
  /** Number of reviews for 5, 4, 3, 2 and 1 stars. */
  ratingBreakdown: [number, number, number, number, number]
  reviews: ProductReview[]
  fileType: ProductFileType
  fileSize: number
  tags: string[]
  createdAt: string
  updatedAt: string
}
