// Types for the seller Add Product flow and the public Explore page (lib/actions/product.ts).
import type { Pagination, ProductStatus } from "@/lib/types/adminTypes"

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

/** Values sent to the API when a product is created or updated. Money is integer paisa. */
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
  /** The uploaded file. An update without one keeps the current file. */
  storageKey?: string
  fileName?: string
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
  totalSales: number
  averageRating: number
  totalReviews: number
  createdAt: string
}

/** A public product with the extra fields the large homepage cards show. */
export type HomeProduct = PublicProduct & {
  previewImages: string[]
  shortDescription: string
  fileSize: number | null
}

/** A page of public products with the matching total. */
export type PublicProductsResult = {
  products: PublicProduct[]
  total: number
  page: number
  limit: number
  totalPages: number
}

/** One of the signed-in seller's own products (GET /products/mine). */
export type SellerProduct = {
  id: string
  name: string
  shortDescription: string
  fullDescription: string
  categoryId: string
  categoryName: string
  thumbnailUrl: string
  previewImages: string[]
  tags: string[]
  fileName: string
  fileSize: number
  pricePaisa: number
  discountPricePaisa: number | null
  fileType: ProductFileType
  status: ProductStatus
  /** The admin's reason. It stays while a rejected product is archived. */
  rejectionReason: string | null
  /** Kept only for products an admin archived. */
  archiveReason: string | null
  totalSales: number
  averageRating: number
  totalReviews: number
  createdAt: string
  updatedAt: string
}

export type SellerProductsResult = {
  products: SellerProduct[]
  /** The newest rejected products (up to 5), whatever the filters. */
  rejected: SellerProduct[]
  /** All of the seller's products per status, whatever the filters. */
  counts: Record<ProductStatus | "all", number>
  pagination: Pagination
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
  fileType: ProductFileType
  fileSize: number
  tags: string[]
  createdAt: string
  updatedAt: string
}
