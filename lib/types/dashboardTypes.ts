// Types for the three dashboard overviews (lib/actions/dashboard.ts). Money is integer paisa and
// dates are ISO strings. A month is text such as "2026-12".
import type { ProductStatus } from "@/lib/types/adminTypes"
import type { ProductFileType } from "@/lib/types/productTypes"
import type { EligibleProduct } from "@/lib/types/reviewTypes"

export type AdminDashboard = {
  stats: {
    users: { total: number; buyers: number; sellers: number; admins: number }
    totalProducts: number
    /** Every order, paid or not. */
    totalOrders: number
    paidOrders: number
    revenuePaisa: number
    pending: { products: number; applications: number }
  }
  monthCount: number
  sales: {
    monthly: { month: string; revenuePaisa: number; orders: number }[]
    /** The same number of months before the chart starts. */
    previous: { revenuePaisa: number; orders: number }
  }
  registrations: {
    monthly: {
      month: string
      buyers: number
      sellers: number
      admins: number
    }[]
    previous: number
  }
  categories: { id: string; name: string; slug: string; count: number }[]
  /** What has waited longest for an admin (at most four of each). */
  queue: {
    products: {
      id: string
      name: string
      thumbnailUrl: string
      categoryName: string
      sellerName: string
      createdAt: string
    }[]
    applications: {
      id: string
      storeName: string
      applicantName: string
      createdAt: string
    }[]
  }
}

export type BestSeller = {
  id: string
  name: string
  thumbnailUrl: string
  units: number
  earningsPaisa: number
  averageRating: number
  totalReviews: number
}

export type SellerDashboard = {
  products: Record<ProductStatus | "total", number>
  monthCount: number
  /** The whole store, or only the selected product. */
  performance: {
    units: number
    earningsPaisa: number
    rating: { average: number; count: number }
    monthly: { month: string; units: number; earningsPaisa: number }[]
    previous: { units: number; earningsPaisa: number }
  }
  selected: {
    id: string
    name: string
    thumbnailUrl: string
    status: ProductStatus
  } | null
  bestSellers: BestSeller[]
  productOptions: { id: string; name: string }[]
}

export type LibraryProduct = {
  id: string
  name: string
  thumbnailUrl: string
  fileType: ProductFileType
  fileSize: number
  purchasedAt: string
  /** Null when it was never downloaded. */
  lastAccessedAt: string | null
}

export type RecentPurchase = {
  id: string
  paidAt: string
  totalPaisa: number
  items: { productId: string; name: string; thumbnailUrl: string }[]
}

export type BuyerDashboard = {
  stats: {
    purchases: number
    spentPaisa: number
    downloadable: number
    publishedReviews: number
  }
  recentDownloads: LibraryProduct[]
  notDownloaded: LibraryProduct[]
  recentPurchases: RecentPurchase[]
  awaitingReview: { products: EligibleProduct[]; total: number }
}
