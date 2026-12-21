import { LockIcon, StarIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { ratingBreakdown } from "../../_lib/seller-demo"
import { Stars } from "@/components/product/stars"
import { formatCount } from "@/lib/format"
import { cn } from "@/lib/utils"

/** Average rating and how many reviews gave 5, 4, 3, 2 and 1 stars (demo figures). */
export function RatingSummary() {
  const total = ratingBreakdown.reduce((sum, count) => sum + count, 0)
  const weighted = ratingBreakdown.reduce(
    (sum, count, index) => sum + count * (5 - index),
    0
  )
  const average = weighted / total

  return (
    <section
      aria-label="Rating summary"
      className={cn(
        cardClass,
        "grid gap-6 p-5 sm:p-6 md:grid-cols-[auto_1fr] md:items-center xl:grid-cols-[auto_1fr_auto]"
      )}
    >
      <div className="flex items-center gap-5">
        <span className="flex size-24 shrink-0 flex-col items-center justify-center rounded-2xl bg-brand-tint">
          <span className="font-display text-4xl leading-none font-extrabold text-brand-midnight">
            {average.toFixed(1)}
          </span>
          <StarIcon
            aria-hidden="true"
            className="mt-1 size-5 fill-brand-rating text-brand-rating"
          />
        </span>
        <div>
          <Stars value={average} className="size-6" />
          <p className="mt-1 font-bold text-brand-midnight">
            {formatCount(total)} reviews
          </p>
          <p className="text-[15px] text-brand-steel">
            Across all your products
          </p>
        </div>
      </div>

      <ul className="space-y-2" aria-label="Reviews by rating">
        {ratingBreakdown.map((count, index) => {
          const stars = 5 - index
          return (
            <li key={stars} className="flex items-center gap-3 text-[15px]">
              <span className="flex w-9 shrink-0 items-center gap-1 font-semibold text-brand-midnight">
                {stars}
                <StarIcon
                  aria-hidden="true"
                  className="size-4 fill-brand-rating text-brand-rating"
                />
              </span>
              <span
                aria-hidden="true"
                className="h-2.5 flex-1 overflow-hidden rounded-full bg-brand-border/60"
              >
                <span
                  className="block h-full rounded-full bg-brand-rating"
                  style={{ width: `${(count / total) * 100}%` }}
                />
              </span>
              <span className="w-8 shrink-0 text-right text-brand-steel tabular-nums">
                {count}
              </span>
            </li>
          )
        })}
      </ul>

      <p className="flex items-start gap-3 rounded-xl bg-brand-porcelain px-4 py-3 text-[15px] text-brand-midnight md:col-span-2 xl:col-span-1 xl:max-w-64">
        <LockIcon
          aria-hidden="true"
          className="mt-0.5 size-5 shrink-0 text-brand-steel"
        />
        Reviews are read-only. Only buyers can write them and only admins can
        remove them.
      </p>
    </section>
  )
}
