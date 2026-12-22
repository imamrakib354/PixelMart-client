import Link from "next/link"
import { MessageSquareTextIcon } from "lucide-react"

import { MoreReviewsButton } from "./more-reviews-button"
import { MyReview } from "./my-review"
import { ReviewCard } from "./review-card"
import { ReviewForm } from "./review-form"
import { Stars } from "@/components/product/stars"
import type { ViewerState } from "../_lib/product-details"
import { formatCount } from "@/lib/format"
import type { ProductDetails } from "@/lib/types/productTypes"

/** Rating summary with the 5→1 breakdown, the viewer's review box, and the review list. */
export function ReviewsSection({
  product,
  state,
}: {
  product: ProductDetails
  state: ViewerState
}) {
  const total = product.totalReviews
  // Demo: the buyer's own review in the "reviewed" state.
  const myReview = { ...product.reviews[0], id: "mine", name: "You" }
  const loginHref = `/login?redirect=${encodeURIComponent(`/products/${product.id}`)}`

  let composer: React.ReactNode = null
  if (state === "purchased") {
    composer = (
      <div id="write-review" className="scroll-mt-24">
        <ReviewForm title="Write a review" submitLabel="Submit review" />
      </div>
    )
  } else if (state === "reviewed") {
    composer = (
      <div id="my-review" className="scroll-mt-24">
        <MyReview review={myReview} />
      </div>
    )
  } else if (state === "guest" || state === "buyer" || state === "own") {
    composer = (
      <div className="flex items-start gap-3 rounded-2xl bg-brand-porcelain px-4 py-3.5 text-[15px] text-brand-steel">
        <MessageSquareTextIcon
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-brand-teal"
        />
        <p>
          {state === "own" ? (
            "Sellers cannot review their own products."
          ) : state === "guest" ? (
            <>
              Reviews come from verified buyers only.{" "}
              <Link
                href={loginHref}
                className="font-semibold text-brand-teal underline-offset-4 hover:underline"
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
  }

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="scroll-mt-24 rounded-3xl border border-brand-border bg-white p-5 sm:p-7"
    >
      <h2
        id="reviews-heading"
        className="font-display text-2xl font-extrabold tracking-tight text-brand-midnight"
      >
        Customer reviews
      </h2>

      <div className="mt-5 grid gap-8 lg:grid-cols-[320px_minmax(0,1fr)] lg:gap-10">
        {/* Summary */}
        <div className="lg:border-r lg:border-brand-border/70 lg:pr-10">
          {total > 0 ? (
            <>
              <p className="flex items-end gap-3">
                <span className="font-display text-6xl leading-none font-extrabold tracking-tight text-brand-midnight tabular-nums">
                  {product.averageRating.toFixed(1)}
                </span>
                <span className="pb-1.5 text-brand-steel">out of 5</span>
              </p>
              <div className="mt-3">
                <Stars value={product.averageRating} className="size-6" />
              </div>
              <p className="mt-2 text-brand-steel">
                Based on {formatCount(total)} verified{" "}
                {total === 1 ? "review" : "reviews"}
              </p>
              <ul className="mt-5 space-y-2.5">
                {product.ratingBreakdown.map((count, index) => {
                  const stars = 5 - index
                  const percent = Math.round((count / total) * 100)
                  return (
                    <li
                      key={stars}
                      className="grid grid-cols-[2.5rem_minmax(0,1fr)_2.75rem] items-center gap-3 text-sm"
                    >
                      <span className="font-semibold text-brand-midnight">
                        {stars} ★<span className="sr-only"> stars</span>
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-2.5 overflow-hidden rounded-full bg-brand-border/60"
                      >
                        <span
                          className="block h-full rounded-full bg-brand-teal"
                          style={{ width: `${percent}%` }}
                        />
                      </span>
                      <span className="text-right text-brand-steel tabular-nums">
                        {percent}%
                      </span>
                    </li>
                  )
                })}
              </ul>
            </>
          ) : (
            <p className="text-brand-steel">
              No reviews yet. Buyers can review a product after they purchase
              it.
            </p>
          )}
        </div>

        {/* Viewer's review box and the list */}
        <div className="min-w-0">
          {composer}
          {product.reviews.length > 0 && (
            <div className="divide-y divide-brand-border/70">
              {product.reviews.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>
          )}
          {total > product.reviews.length && (
            <div className="border-t border-brand-border/70 pt-5">
              <MoreReviewsButton remaining={total - product.reviews.length} />
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
