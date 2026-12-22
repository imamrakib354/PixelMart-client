"use server"

// Customer reviews. The signed-in user's JWT tells Express who is asking; it checks the purchase,
// the ownership and the role itself.
import { apiFetch, publicFetch } from "@/lib/helpers/api-fetch"
import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { ActionResult } from "@/lib/types/productTypes"
import type {
  AdminReviewsResult,
  BuyerReviewsResult,
  EligibleProductsResult,
  ProductReviewsResult,
  ReviewEligibility,
  SellerReviewsResult,
} from "@/lib/types/reviewTypes"

const NETWORK_ERROR = "Could not reach the server. Please try again."

/** Reads the answer of a request: its data, or the API's error message. */
async function readResult<T>(
  request: Promise<Response>,
  fallback: string
): Promise<ActionResult<T>> {
  try {
    const response = await request
    const data = await response.json().catch(() => null)
    if (!response.ok || !data) return { error: data?.message ?? fallback }
    return data
  } catch {
    return { error: NETWORK_ERROR }
  }
}

/** Published reviews of one product with its rating summary (no login needed). */
export async function getProductReviews(productId: string, query: ListQuery) {
  return readResult<ProductReviewsResult>(
    publicFetch(
      `/products/${encodeURIComponent(productId)}/reviews${toQueryString(query)}`
    ),
    "Could not load the reviews."
  )
}

/** Whether the signed-in buyer can review the product, and their own review if there is one. */
export async function getReviewEligibility(productId: string) {
  return readResult<ReviewEligibility>(
    apiFetch(`/products/${encodeURIComponent(productId)}/review-eligibility`),
    "Could not check if you can review this product."
  )
}

export async function createReview(
  productId: string,
  rating: number,
  comment: string
) {
  return readResult<{ reviewId: string }>(
    apiFetch("/reviews", {
      method: "POST",
      body: JSON.stringify({ productId, rating, comment }),
    }),
    "Could not save your review."
  )
}

export async function updateReview(
  reviewId: string,
  rating: number,
  comment: string
) {
  return readResult<{ message: string }>(
    apiFetch(`/reviews/${encodeURIComponent(reviewId)}`, {
      method: "PATCH",
      body: JSON.stringify({ rating, comment }),
    }),
    "Could not update your review."
  )
}

export async function deleteReview(reviewId: string) {
  return readResult<{ message: string }>(
    apiFetch(`/reviews/${encodeURIComponent(reviewId)}`, { method: "DELETE" }),
    "Could not delete your review."
  )
}

export async function getMyReviews(query: ListQuery) {
  return readResult<BuyerReviewsResult>(
    apiFetch(`/buyer/reviews${toQueryString(query)}`),
    "Could not load your reviews."
  )
}

/** Products the buyer paid for and has not reviewed. */
export async function getEligibleProducts(query: ListQuery) {
  return readResult<EligibleProductsResult>(
    apiFetch(`/buyer/reviews/eligible-products${toQueryString(query)}`),
    "Could not load the products you can review."
  )
}

export async function getSellerReviews(query: ListQuery) {
  return readResult<SellerReviewsResult>(
    apiFetch(`/seller/reviews${toQueryString(query)}`),
    "Could not load your reviews."
  )
}

export async function getAdminReviews(query: ListQuery) {
  return readResult<AdminReviewsResult>(
    apiFetch(`/admin/reviews${toQueryString(query)}`),
    "Could not load reviews."
  )
}

/** Admin only: hides a review everywhere and keeps the reason. */
export async function removeReview(reviewId: string, moderationReason: string) {
  return readResult<{ message: string }>(
    apiFetch(`/admin/reviews/${encodeURIComponent(reviewId)}/remove`, {
      method: "PATCH",
      body: JSON.stringify({ moderationReason }),
    }),
    "Could not remove the review."
  )
}
