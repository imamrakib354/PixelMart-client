"use client"

import { useState } from "react"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

const ratingWords = ["", "Poor", "Fair", "Good", "Very good", "Excellent"]

/** Five clickable stars with a word for the rating (Poor ... Excellent). */
export function StarRatingInput({
  value,
  onChange,
  disabled,
}: {
  value: number
  onChange: (value: number) => void
  disabled?: boolean
}) {
  const [hovered, setHovered] = useState(0)
  const shown = hovered || value

  return (
    <div className="flex items-center gap-3">
      <div className="flex" onMouseLeave={() => setHovered(0)}>
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            disabled={disabled}
            onClick={() => onChange(star)}
            onMouseEnter={() => setHovered(star)}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            aria-pressed={value === star}
            className="rounded-md p-1 outline-none focus-visible:ring-2 focus-visible:ring-brand-teal disabled:cursor-not-allowed"
          >
            <StarIcon
              aria-hidden="true"
              className={cn(
                "size-7 transition-colors",
                star <= shown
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
  )
}
