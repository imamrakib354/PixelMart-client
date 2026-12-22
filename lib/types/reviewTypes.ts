// Types for customer reviews (lib/actions/reviews.ts). Dates are ISO strings.
import type { Pagination } from "@/lib/types/adminTypes"

export type ReviewStatus = "published" | "removed"

type ReviewBase = {
  id: string
  /** Whole number from 1 to 5. */
  rating: number
  comment: string
  createdAt: string
}

export type Reviewer = { name: string; image: string | null }

export type ReviewedProduct = {
  id: string
  name: string
  thumbnailUrl: string
  /** Only approved products have a public page to link to. */
  isPublic: boolean
}

/** Set when an admin removed the review. */
export type ReviewRemoval = { reason: string; at: string } | null

/** Average, total, and how many reviews gave 5, 4, 3, 2 and 1 stars. */
export type RatingTotals = { average: number; total: number; counts: number[] }

/** A review as visitors and the seller see it. */
export type PublicReview = ReviewBase & { reviewer: Reviewer }

export type ProductReviewsResult = {
  reviews: PublicReview[]
  summary: RatingTotals
  pagination: Pagination
}

/** The buyer's own review of the product they are looking at. */
export type OwnReview = ReviewBase & {
  status: ReviewStatus
  moderationReason: string | null
}

export type ReviewEligibility = {
  canReview: boolean
  /** Why the buyer cannot review it ("" when they can). */
  message: string
  review: OwnReview | null
}

export type BuyerReview = ReviewBase & {
  product: ReviewedProduct
  removed: ReviewRemoval
}

export type BuyerReviewsResult = {
  reviews: BuyerReview[]
  counts: Record<ReviewStatus, number>
  pagination: Pagination
}

/** A product the buyer paid for and has not reviewed yet. */
export type EligibleProduct = {
  id: string
  name: string
  thumbnailUrl: string
  purchasedAt: string
}

export type EligibleProductsResult = {
  products: EligibleProduct[]
  pagination: Pagination
}

export type SellerReviewProduct = ReviewedProduct & {
  averageRating: number
  totalReviews: number
}

export type SellerReviewsResult = {
  products: SellerReviewProduct[]
  /** The product whose reviews are shown, or null when the seller has none. */
  selectedId: string | null
  summary: RatingTotals
  reviews: PublicReview[]
  pagination: Pagination
}

export type AdminReview = ReviewBase & {
  product: ReviewedProduct
  reviewer: Reviewer & {
    email: string
    joinedAt: string | null
    purchases: number
    reviews: number
    /** How many of their reviews an admin has removed. */
    removed: number
  }
  removed: ReviewRemoval
}

export type AdminReviewsResult = {
  reviews: AdminReview[]
  counts: Record<ReviewStatus, number>
  pagination: Pagination
}
