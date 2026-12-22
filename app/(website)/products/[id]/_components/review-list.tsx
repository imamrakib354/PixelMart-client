"use client"

import { useState } from "react"
import { toast } from "react-toastify"

import { MoreReviewsButton } from "./more-reviews-button"
import { ReviewCard } from "./review-card"
import { getProductReviews } from "@/lib/actions/reviews"
import type { ListQuery, Pagination } from "@/lib/types/orderTypes"
import type { PublicReview } from "@/lib/types/reviewTypes"

/** The first page of reviews from the server. "Show more reviews" loads the next page below it. */
export function ReviewList({
  productId,
  filters,
  reviews,
  pagination,
}: {
  productId: string
  filters: ListQuery
  reviews: PublicReview[]
  pagination: Pagination
}) {
  const [shown, setShown] = useState(reviews)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)

  async function showMore() {
    setLoading(true)
    const result = await getProductReviews(productId, {
      ...filters,
      page: String(page + 1),
    })
    setLoading(false)
    if (result.error !== undefined) {
      toast.error(result.error)
      return
    }
    // A review written meanwhile moves the pages by one: skip the ones already shown.
    const next = result.reviews.filter(
      (review) => !shown.some((item) => item.id === review.id)
    )
    setShown([...shown, ...next])
    setPage(page + 1)
  }

  return (
    <>
      {shown.length === 0 ? (
        <p className="mt-5 rounded-2xl bg-brand-porcelain px-4 py-10 text-center text-brand-steel">
          No reviews match these filters.
        </p>
      ) : (
        <div className="mt-2 divide-y divide-brand-border/70">
          {shown.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-brand-border/70 pt-5">
        <p className="text-sm text-brand-steel">
          Showing {shown.length} of {pagination.total}{" "}
          {pagination.total === 1 ? "review" : "reviews"}
        </p>
        {page < pagination.totalPages && (
          <MoreReviewsButton onClick={showMore} loading={loading} />
        )}
      </div>
    </>
  )
}
