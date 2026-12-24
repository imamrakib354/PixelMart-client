import Link from "next/link"
import { MessageSquareTextIcon, ShieldAlertIcon } from "lucide-react"

import { MyReview } from "./my-review"
import { ReviewBrowser } from "./review-browser"
import type { ViewerState } from "../_lib/product-details"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { ActionResult, ProductDetails } from "@/lib/types/productTypes"
import type { OwnReview, ProductReviewsResult } from "@/lib/types/reviewTypes"

/**
 * Customer reviews: the review box (only for a buyer who paid for the product), then the rating
 * summary and the published reviews.
 */
export function ReviewsSection({
  product,
  state,
  myReview,
  result,
  filters,
}: {
  product: ProductDetails
  state: ViewerState
  /** The signed-in buyer's own review of this product. */
  myReview: OwnReview | null
  result: ActionResult<ProductReviewsResult>
  filters: ListQuery
}) {
  const loginHref = `/login?redirect=${encodeURIComponent(`/products/${product.id}`)}`
  const owned = state === "purchased" || state === "reviewed"

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 space-y-6 rounded-3xl border border-border bg-card p-5 sm:p-7"
    >
      <h2
        id="reviews-heading"
        className="font-display text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
      >
        Customer reviews
      </h2>

      {owned ? (
        <div id="write-review" className="scroll-mt-24">
          <MyReview
            productId={product.id}
            name={product.name}
            image={product.thumbnailUrl}
            review={myReview}
          />
        </div>
      ) : state === "removed" ? (
        <div className="flex items-start gap-3 rounded-2xl bg-destructive-surface px-4 py-3.5 text-[15px] text-destructive-strong">
          <ShieldAlertIcon
            aria-hidden="true"
            className="mt-0.5 size-5 shrink-0"
          />
          <p>
            An admin removed your review of this product, so it cannot be edited
            or written again. <strong>Reason:</strong>{" "}
            {myReview?.moderationReason}
          </p>
        </div>
      ) : (
        state !== "staff" && (
          <div className="flex items-start gap-3 rounded-2xl bg-surface px-4 py-3.5 text-[15px] text-muted-foreground">
            <MessageSquareTextIcon
              aria-hidden="true"
              className="mt-0.5 size-5 shrink-0 text-primary"
            />
            <p>
              {state === "own" ? (
                "Sellers cannot review their own products."
              ) : state === "guest" ? (
                <>
                  Reviews come from verified buyers only.{" "}
                  <Link
                    href={loginHref}
                    className="font-semibold text-primary underline-offset-4 hover:underline"
                  >
                    Sign in
                  </Link>{" "}
                  and purchase this product to share your experience.
                </>
              ) : (
                "Reviews come from verified buyers only. Purchase this product to share your experience."
              )}
            </p>
          </div>
        )
      )}

      {result.error !== undefined ? (
        <p role="alert" className="text-destructive">
          {result.error}
        </p>
      ) : (
        <ReviewBrowser
          productId={product.id}
          result={result}
          filters={filters}
        />
      )}
    </section>
  )
}
