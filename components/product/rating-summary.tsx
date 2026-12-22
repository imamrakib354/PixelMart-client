import { StarIcon } from "lucide-react"

import { formatCount } from "@/lib/format"
import { cn } from "@/lib/utils"

type RatingSummaryProps = {
  average: number
  count: number
  className?: string
}

/** Star, average and review count, or "No reviews". Announced as one phrase to screen readers. */
export function RatingSummary({
  average,
  count,
  className,
}: RatingSummaryProps) {
  if (count === 0) {
    return (
      <span className={cn("shrink-0 text-sm text-brand-steel", className)}>
        No reviews
      </span>
    )
  }

  return (
    <span
      role="img"
      aria-label={`Rated ${average.toFixed(1)} out of 5 from ${count} ${count === 1 ? "review" : "reviews"}`}
      className={cn(
        "inline-flex shrink-0 items-center gap-1 text-sm tabular-nums",
        className
      )}
    >
      <StarIcon
        aria-hidden="true"
        className="size-4 fill-brand-rating text-brand-rating"
      />
      <span aria-hidden="true" className="font-semibold text-brand-midnight">
        {average.toFixed(1)}
      </span>
      <span aria-hidden="true" className="text-brand-steel">
        ({formatCount(count)})
      </span>
    </span>
  )
}
