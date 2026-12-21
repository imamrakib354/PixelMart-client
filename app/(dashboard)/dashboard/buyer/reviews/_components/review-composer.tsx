"use client"

import { useState } from "react"
import { SendIcon } from "lucide-react"
import { toast } from "react-toastify"

import { cardClass } from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { findDemoProduct } from "../../../_lib/demo-catalog"
import type { DemoReview } from "../../../_lib/demo-reviews"
import { NativeSelect } from "@/components/ui/native-select"
import { StarRatingInput } from "@/components/product/star-rating-input"
import { VerifiedPurchase } from "@/components/product/verified-purchase"
import { cn } from "@/lib/utils"

const MIN_COMMENT = 10
const MAX_COMMENT = 1000

const selectClass =
  "w-full [&_select]:h-12 [&_select]:rounded-xl [&_select]:border-brand-border [&_select]:bg-white [&_select]:px-4 [&_select]:text-base [&_select]:font-semibold [&_select]:text-brand-midnight dark:[&_select]:bg-white [&_svg]:size-5 [&_svg]:text-brand-midnight"

/** Form for writing a new review or editing an existing one (design: nothing is saved yet). */
export function ReviewComposer({
  reviewableIds,
  initialProductId,
  review,
  onCancel,
}: {
  /** Purchased products that can still be reviewed. */
  reviewableIds: string[]
  initialProductId: string | null
  /** Set when editing: the product is fixed and the form starts with the review's values. */
  review?: DemoReview
  onCancel: () => void
}) {
  const editing = review !== undefined
  const [productId, setProductId] = useState(
    review?.productId ?? initialProductId ?? reviewableIds[0] ?? ""
  )
  const [rating, setRating] = useState(review?.rating ?? 0)
  const [comment, setComment] = useState(review?.comment ?? "")
  const product = productId ? findDemoProduct(productId) : null
  const nothingToReview = !editing && reviewableIds.length === 0

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!productId) {
      toast.error("Choose the product you want to review.")
      return
    }
    if (rating === 0) {
      toast.error("Choose a rating from 1 to 5 stars.")
      return
    }
    if (comment.trim().length < MIN_COMMENT) {
      toast.error(`Write at least ${MIN_COMMENT} characters about the product.`)
      return
    }
    toast.info("Reviews will be available soon.")
  }

  return (
    <section
      id="write-review"
      aria-labelledby="composer-heading"
      className={cn(cardClass, "scroll-mt-24 p-5 sm:p-6 xl:sticky xl:top-24")}
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          id="composer-heading"
          className="font-display text-2xl font-extrabold text-brand-midnight"
        >
          {editing ? "Edit your review" : "Write a review"}
        </h2>
        <VerifiedPurchase />
      </div>

      {nothingToReview ? (
        <p className="mt-5 rounded-xl bg-brand-porcelain px-4 py-5 text-[15px] text-brand-steel">
          You have reviewed everything you bought. When you buy something new
          and the payment is verified, it appears here.
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div>
            <label
              htmlFor="review-product"
              className="text-[15px] font-bold text-brand-midnight"
            >
              Product
            </label>
            <div className="mt-2">
              {editing ? (
                <p className="flex h-12 items-center rounded-xl border border-brand-border bg-brand-porcelain px-4 font-semibold text-brand-midnight">
                  {product?.name}
                </p>
              ) : (
                <NativeSelect
                  id="review-product"
                  className={selectClass}
                  value={productId}
                  onChange={(event) => setProductId(event.target.value)}
                >
                  {reviewableIds.map((id) => (
                    <option key={id} value={id}>
                      {findDemoProduct(id).name}
                    </option>
                  ))}
                </NativeSelect>
              )}
            </div>
            {product && (
              <div className="mt-3 flex items-center gap-3 rounded-xl bg-brand-porcelain/70 p-2.5">
                <ProductThumb src={product.image} className="h-12 w-16" />
                <p className="text-sm text-brand-steel">
                  <span className="font-semibold text-brand-midnight">
                    {product.category}
                  </span>{" "}
                  · {product.fileType.toUpperCase()}
                </p>
              </div>
            )}
            <p className="mt-2 text-sm text-brand-steel">
              {editing
                ? "You can change your rating and comment, not the product."
                : "Only verified purchases appear here."}
            </p>
          </div>

          <fieldset>
            <legend className="text-[15px] font-bold text-brand-midnight">
              Your rating
            </legend>
            <div className="mt-1.5">
              <StarRatingInput value={rating} onChange={setRating} />
            </div>
          </fieldset>

          <div>
            <label
              htmlFor="review-comment"
              className="text-[15px] font-bold text-brand-midnight"
            >
              Your review
            </label>
            <textarea
              id="review-comment"
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              maxLength={MAX_COMMENT}
              rows={6}
              placeholder="What did you like about it? How did you use it?"
              className="mt-2 w-full resize-y rounded-xl border border-brand-border bg-white px-4 py-3 text-base text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20"
            />
            <p className="mt-1.5 flex justify-between text-sm text-brand-steel">
              <span>
                {comment.trim().length < MIN_COMMENT
                  ? `At least ${MIN_COMMENT} characters`
                  : "Looks good"}
              </span>
              <span className="tabular-nums">
                {comment.length}/{MAX_COMMENT}
              </span>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {editing && (
              <button
                type="button"
                onClick={onCancel}
                className="h-12 rounded-xl border border-brand-border bg-white px-6 text-base font-semibold text-brand-midnight transition-colors hover:bg-brand-porcelain"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="inline-flex h-12 min-w-40 flex-1 items-center justify-center gap-2 rounded-xl bg-brand-teal px-6 text-base font-bold text-white shadow-[0_10px_22px_-12px_rgb(0_124_121/0.8)] transition-colors outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
            >
              <SendIcon aria-hidden="true" className="size-5" />
              {editing ? "Save changes" : "Submit review"}
            </button>
          </div>
        </form>
      )}
    </section>
  )
}
