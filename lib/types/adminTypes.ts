// Types for the admin User Management, Seller Applications and Product Management pages
// (lib/actions/admin.ts).

import type { ProductFileType } from "@/lib/types/productTypes"

export type UserRole = "buyer" | "seller" | "admin"

export type ApplicationStatus = "pending" | "approved" | "rejected"

/** Page info returned with every admin list. `total` counts the filtered records. */
export type Pagination = {
  page: number
  limit: number
  total: number
  totalPages: number
}

/** A user row in User Management (safe fields only). Dates are ISO strings. */
export type AdminUser = {
  id: string
  name: string
  email: string
  image: string | null
  role: UserRole
  banned: boolean
  createdAt: string
}

/** GET /admin/users: one page of users, counts for all users, and page info. */
export type AdminUsersResult = {
  users: AdminUser[]
  stats: { totalUsers: number; activeUsers: number; blockedUsers: number }
  pagination: Pagination
}

/** Values read from the User Management URL. */
export type AdminUsersQuery = {
  search?: string
  role?: string
  status?: string
  page?: string
}

/** A seller application with everything the review panel shows. */
export type AdminSellerApplication = {
  id: string
  userId: string
  applicantName: string
  applicantEmail: string
  applicantImage: string | null
  storeName: string
  storeDescription: string
  contactEmail: string
  contactPhone: string
  portfolioUrl: string | null
  status: ApplicationStatus
  rejectionReason: string | null
  reviewedAt: string | null
  createdAt: string
}

/** GET /admin/sellers: one page of applications, counts for every status, and page info. */
export type AdminSellersResult = {
  applications: AdminSellerApplication[]
  stats: Record<ApplicationStatus, number>
  pagination: Pagination
}

/** Values read from the Seller Applications URL. */
export type AdminSellersQuery = {
  status?: string
  page?: string
}

export type ProductStatus = "pending" | "approved" | "rejected" | "archived"

/** A product row and review card in Product Management. The private file key is never sent. */
export type AdminProduct = {
  id: string
  name: string
  sellerId: string
  sellerName: string
  categoryName: string
  categorySlug: string | null
  thumbnailUrl: string
  previewImages: string[]
  pricePaisa: number
  discountPricePaisa: number | null
  fileName: string
  fileType: ProductFileType
  fileSize: number
  status: ProductStatus
  rejectionReason: string | null
  archiveReason: string | null
  createdAt: string
  updatedAt: string
}

/** GET /admin/products/:id: everything in AdminProduct plus descriptions, tags and sales. */
export type AdminProductDetail = AdminProduct & {
  shortDescription: string
  fullDescription: string
  tags: string[]
  currency: string
  totalSales: number
  averageRating: number
  totalReviews: number
}

/** GET /admin/products: one page of products, counts for every status, and page info. */
export type AdminProductsResult = {
  products: AdminProduct[]
  stats: Record<ProductStatus | "all", number>
  pagination: Pagination
}

/** Values read from the Product Management URL. */
export type AdminProductsQuery = {
  search?: string
  category?: string
  status?: string
  dateFrom?: string
  dateTo?: string
  sort?: string
  page?: string
}

/** Result of an admin change: a success message or an error. */
export type AdminActionResult =
  { message: string; error?: undefined } | { error: string }
