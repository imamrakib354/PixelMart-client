import Link from "next/link"
import { StarIcon } from "lucide-react"

import { cn } from "@/lib/utils"

/** The 5 to 1 star bars. Each bar is a link that filters the reviews to that rating. */
export function RatingBars({
  counts,
  active,
  hrefFor,
}: {
  /** How many reviews gave 5, 4, 3, 2 and 1 stars. */
  counts: number[]
  /** The chosen rating ("5" to "1"), or "" for all. */
  active: string
  /** The page filtered to a rating ("" = all). */
  hrefFor: (rating: string) => string
}) {
  const total = counts.reduce((sum, count) => sum + count, 0)

  return (
    <ul className="space-y-1" aria-label="Filter by rating">
      {counts.map((count, index) => {
        const stars = String(5 - index)
        const percent = total === 0 ? 0 : Math.round((count / total) * 100)
        const selected = active === stars
        return (
          <li key={stars}>
            <Link
              href={hrefFor(selected ? "" : stars)}
              scroll={false}
              aria-current={selected ? "true" : undefined}
              aria-label={`${stars} stars: ${count} reviews`}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-2 py-1 text-sm outline-none hover:bg-brand-porcelain focus-visible:ring-2 focus-visible:ring-brand-teal",
                selected && "bg-brand-tint hover:bg-brand-tint"
              )}
            >
              <span className="flex w-8 shrink-0 items-center gap-1 font-semibold text-brand-midnight">
                {stars}
                <StarIcon
                  aria-hidden="true"
                  className="size-3.5 fill-brand-rating text-brand-rating"
                />
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 flex-1 overflow-hidden rounded-full bg-brand-border/60"
              >
                <span
                  className="block h-full rounded-full bg-brand-teal"
                  style={{ width: `${percent}%` }}
                />
              </span>
              <span className="w-9 shrink-0 text-right text-brand-steel tabular-nums">
                {percent}%
              </span>
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
