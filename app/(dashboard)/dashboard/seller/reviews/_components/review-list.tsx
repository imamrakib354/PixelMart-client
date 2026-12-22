import { ReviewDetails } from "./review-details"
import { ReviewFilters } from "./review-filters"
import { cardClass } from "../../../_components/dashboard-styles"
import { TablePagination } from "../../../_components/table-pagination"
import type { ListQuery, Pagination } from "@/lib/types/orderTypes"
import type { PublicReview } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/** The chosen product's reviews with rating and sort filters. */
export function ReviewList({
  reviews,
  pagination,
  hasReviews,
  params,
}: {
  reviews: PublicReview[]
  pagination: Pagination
  /** The product has at least one review, whatever the filters. */
  hasReviews: boolean
  params: ListQuery
}) {
  return (
    <section
      aria-labelledby="reviews-heading"
      className={cn(cardClass, "overflow-hidden")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-4 sm:px-5">
        <h2
          id="reviews-heading"
          className="font-display text-xl font-extrabold text-brand-midnight"
        >
          Customer reviews
        </h2>
        <ReviewFilters params={params} />
      </div>

      <div className="divide-y divide-brand-border border-t border-brand-border">
        {reviews.length === 0 ? (
          <p className="px-5 py-12 text-center text-brand-steel">
            {hasReviews
              ? "No reviews have this rating."
              : "This product has no reviews yet."}
          </p>
        ) : (
          reviews.map((review) => (
            <ReviewDetails key={review.id} review={review} />
          ))
        )}
      </div>

      <TablePagination pagination={pagination} label="reviews" />
    </section>
  )
}
