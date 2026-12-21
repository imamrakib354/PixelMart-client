// Types for the admin User Management and Seller Applications pages (lib/actions/admin.ts).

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

/** Result of an admin change: a success message or an error. */
export type AdminActionResult =
  { message: string; error?: undefined } | { error: string }
