"use client"

import { useState } from "react"
import { StarIcon } from "lucide-react"
import { toast } from "react-toastify"

import { VerifiedBadge } from "./verified-badge"
import { cn } from "@/lib/utils"

const MAX_COMMENT = 1000
const ratingWords = ["", "Poor", "Fair", "Good", "Very good", "Excellent"]

/** Star picker and comment box for writing or editing a review (design: not saved yet). */
export function ReviewForm({
  title,
  initialRating = 0,
  initialComment = "",
  submitLabel,
  onCancel,
}: {
  title: string
  initialRating?: number
  initialComment?: string
  submitLabel: string
  /** Called by Cancel; without it Cancel clears the form. */
  onCancel?: () => void
}) {
  const [rating, setRating] = useState(initialRating)
  const [hovered, setHovered] = useState(0)
  const [comment, setComment] = useState(initialComment)
  const shown = hovered || rating

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (rating === 0) {
      toast.error("Choose a rating from 1 to 5 stars.")
      return
    }
    if (!comment.trim()) {
      toast.error("Write a few words about the product.")
      return
    }
    toast.info("Reviews will be available soon.")
  }

  function handleCancel() {
    if (onCancel) {
      onCancel()
      return
    }
    setRating(0)
    setComment("")
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border-2 border-brand-teal/40 bg-brand-tint/40 p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-center gap-2.5">
        <h3 className="font-display text-xl font-extrabold text-brand-midnight">
          {title}
        </h3>
        <VerifiedBadge />
      </div>

      <fieldset className="mt-4">
        <legend className="text-[15px] font-medium text-brand-midnight">
          Your rating
        </legend>
        <div className="mt-2 flex items-center gap-3">
          <div className="flex" onMouseLeave={() => setHovered(0)}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => setRating(value)}
                onMouseEnter={() => setHovered(value)}
                aria-label={`${value} star${value > 1 ? "s" : ""}`}
                aria-pressed={rating === value}
                className="rounded-md p-1 outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                <StarIcon
                  aria-hidden="true"
                  className={cn(
                    "size-7 transition-colors",
                    value <= shown
                      ? "fill-brand-rating text-brand-rating"
                      : "text-brand-steel/50"
                  )}
                />
              </button>
            ))}
          </div>
          <span className="text-sm font-semibold text-brand-steel">
            {ratingWords[shown]}
          </span>
        </div>
      </fieldset>

      <label className="mt-4 block">
        <span className="sr-only">Your review</span>
        <textarea
          value={comment}
          onChange={(event) => setComment(event.target.value)}
          maxLength={MAX_COMMENT}
          rows={4}
          placeholder="What did you like about it? How did you use it?"
          className="w-full resize-y rounded-xl border border-brand-border bg-white px-4 py-3 text-[15px] text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-2 focus-visible:ring-brand-teal/30"
        />
      </label>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <span className="text-sm text-brand-steel tabular-nums">
          {comment.length}/{MAX_COMMENT}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={handleCancel}
            className="h-11 rounded-xl px-4 text-[15px] font-semibold text-brand-steel outline-none hover:bg-white hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="h-11 rounded-xl bg-brand-teal px-5 text-[15px] font-semibold text-white outline-none hover:bg-brand-teal-hover focus-visible:ring-2 focus-visible:ring-brand-teal focus-visible:ring-offset-2"
          >
            {submitLabel}
          </button>
        </div>
      </div>
    </form>
  )
}
