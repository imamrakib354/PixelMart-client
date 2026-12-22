"use client"

import { useState } from "react"
import Image from "next/image"
import { SendIcon } from "lucide-react"
import { toast } from "react-toastify"

import { VerifiedBadge } from "./verified-badge"
import { StarRatingInput } from "@/components/product/star-rating-input"
import { skipImageOptimizer } from "@/lib/image"
import { MAX_COMMENT, reviewFormError } from "@/lib/reviews"

/** The "How was it?" band: the product on the left, stars and comment on the right. */
export function ReviewForm({
  name,
  image,
  review,
  busy,
  onSave,
  onCancel,
}: {
  name: string
  image: string
  /** Set when editing: the form starts with these values. */
  review: { rating: number; comment: string } | null
  /** Saving: the buttons are disabled so the review is sent once. */
  busy: boolean
  onSave: (rating: number, comment: string) => void
  onCancel?: () => void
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
    <form
      onSubmit={handleSubmit}
      className="grid gap-5 rounded-2xl border border-brand-turquoise/50 bg-gradient-to-br from-brand-tint to-white p-4 sm:p-6 md:grid-cols-[220px_minmax(0,1fr)] md:gap-7"
    >
      <div className="flex items-center gap-4 md:flex-col md:items-start md:border-r md:border-brand-turquoise/40 md:pr-7">
        <span className="relative block aspect-[4/3] w-28 shrink-0 overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-brand-border md:w-full">
          <Image
            src={image}
            alt=""
            fill
            sizes="220px"
            unoptimized={skipImageOptimizer(image)}
            className="object-cover"
          />
        </span>
        <div className="min-w-0 space-y-2">
          <h3 className="font-display text-lg leading-snug font-extrabold text-brand-midnight">
            {review ? "Edit your review" : `How was ${name}?`}
          </h3>
          <VerifiedBadge />
        </div>
      </div>

      <div className="min-w-0">
        <fieldset>
          <legend className="sr-only">Your rating</legend>
          <StarRatingInput
            value={rating}
            onChange={setRating}
            disabled={busy}
          />
        </fieldset>
        <label className="mt-3 block">
          <span className="sr-only">Your review</span>
          <textarea
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            maxLength={MAX_COMMENT}
            disabled={busy}
            rows={3}
            placeholder="What worked well for you? How did you use it?"
            className="w-full resize-y rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal/30"
          />
        </label>
        <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
          <span className="text-sm text-brand-steel tabular-nums">
            {comment.length}/{MAX_COMMENT}
          </span>
          <div className="flex gap-2">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                disabled={busy}
                className="h-11 rounded-xl px-4 text-[15px] font-semibold text-brand-steel outline-none hover:bg-white hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={busy}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-brand-teal px-5 text-[15px] font-semibold text-white outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <SendIcon aria-hidden="true" className="size-4" />
              {busy ? "Saving..." : review ? "Save changes" : "Submit review"}
            </button>
          </div>
        </div>
      </div>
    </form>
  )
}
