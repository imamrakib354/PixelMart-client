"use client"

import { useState } from "react"
import { SendIcon, XIcon } from "lucide-react"
import { toast } from "react-toastify"

import { cardClass } from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { StarRatingInput } from "@/components/product/star-rating-input"
import { VerifiedPurchase } from "@/components/product/verified-purchase"
import { MAX_COMMENT, reviewFormError } from "@/lib/reviews"
import { cn } from "@/lib/utils"

/** The side panel for writing a new review or editing one. */
export function ReviewComposer({
  product,
  review,
  busy,
  onSave,
  onClose,
}: {
  product: { name: string; thumbnailUrl: string }
  /** Set when editing: the form starts with these values. */
  review?: { rating: number; comment: string }
  /** Saving: the button is disabled so the review is sent once. */
  busy: boolean
  onSave: (rating: number, comment: string) => void
  onClose: () => void
}) {
  const [rating, setRating] = useState(review?.rating ?? 0)
  const [comment, setComment] = useState(review?.comment ?? "")

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const problem = reviewFormError(rating, comment)
    if (problem) {
      toast.error(problem)
      return
    }
    onSave(rating, comment.trim())
  }

  return (
    <section
      id="write-review"
      aria-labelledby="composer-heading"
      className={cn(
        cardClass,
        "order-first scroll-mt-24 p-5 sm:p-6 xl:sticky xl:top-24 xl:order-none"
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h2
          id="composer-heading"
          className="font-display text-2xl font-extrabold text-brand-midnight"
        >
          {review ? "Edit your review" : "Write a review"}
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg text-brand-steel outline-none hover:bg-brand-porcelain hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
        >
          <XIcon aria-hidden="true" className="size-5" />
        </button>
      </div>

      <div className="mt-4 flex items-center gap-3 rounded-xl bg-brand-porcelain/70 p-3">
        <ProductThumb src={product.thumbnailUrl} className="h-14 w-20" />
        <div className="min-w-0">
          <p className="truncate font-bold text-brand-midnight">
            {product.name}
          </p>
          <div className="mt-1">
            <VerifiedPurchase />
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-5">
        <fieldset>
          <legend className="text-[15px] font-bold text-brand-midnight">
            Your rating
          </legend>
          <div className="mt-1.5">
            <StarRatingInput
              value={rating}
              onChange={setRating}
              disabled={busy}
            />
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
            disabled={busy}
            rows={6}
            placeholder="What did you like about it? How did you use it?"
            className="mt-2 w-full resize-y rounded-xl border border-brand-border bg-white px-4 py-3 text-base text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20"
          />
          <p className="mt-1.5 text-right text-sm text-brand-steel tabular-nums">
            {comment.length}/{MAX_COMMENT}
          </p>
        </div>

        <button
          type="submit"
          disabled={busy}
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-brand-teal px-6 text-base font-bold text-white shadow-[0_10px_22px_-12px_rgb(0_124_121/0.8)] outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <SendIcon aria-hidden="true" className="size-5" />
          {busy ? "Saving..." : review ? "Save changes" : "Submit review"}
        </button>
      </form>
    </section>
  )
}
