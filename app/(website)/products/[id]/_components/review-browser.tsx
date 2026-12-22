import Link from "next/link"
import { StarIcon } from "lucide-react"

import { ReviewList } from "./review-list"
import { ReviewSelects } from "./review-selects"
import { RatingBars } from "@/components/product/rating-bars"
import { Stars } from "@/components/product/stars"
import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { ProductReviewsResult } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/**
 * Rating summary on the left; rating chips, date and sort filters, and the list on the right.
 * Every filter is in the URL, for example ?rating=5&period=30&sort=highest
 */
export function ReviewBrowser({
  productId,
  result,
  filters,
}: {
  productId: string
  result: ProductReviewsResult
  filters: ListQuery
}) {
  const { summary, reviews, pagination } = result
  const rating = filters.rating ?? ""
  const hrefFor = (value: string) =>
    `/products/${productId}${toQueryString({ ...filters, rating: value })}`

  if (summary.total === 0) {
    return (
      <div className="rounded-2xl bg-brand-porcelain px-4 py-10 text-center">
        <p className="font-display text-xl font-extrabold text-brand-midnight">
          No reviews yet
        </p>
        <p className="mt-1 text-brand-steel">
          Buyers of this product have not reviewed it so far.
        </p>
      </div>
    )
  }

  return (
    <div className="grid gap-7 lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-9">
      <div className="lg:border-r lg:border-brand-border/70 lg:pr-9">
        <p className="flex items-end gap-3">
          <span className="font-display text-6xl leading-none font-extrabold tracking-tight text-brand-midnight tabular-nums">
            {summary.average.toFixed(1)}
          </span>
          <span className="pb-1.5 text-brand-steel">out of 5</span>
        </p>
        <div className="mt-3">
          <Stars value={summary.average} className="size-6" />
        </div>
        <p className="mt-2 mb-4 text-brand-steel">
          {summary.total} verified {summary.total === 1 ? "review" : "reviews"}
        </p>
        <RatingBars counts={summary.counts} active={rating} hrefFor={hrefFor} />
      </div>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Filter by rating" className="flex flex-wrap gap-2">
            {["", "5", "4", "3", "2", "1"].map((value) => (
              <Link
                key={value}
                href={hrefFor(value)}
                scroll={false}
                aria-current={rating === value ? "true" : undefined}
                className={cn(
                  "inline-flex h-10 min-w-12 items-center justify-center gap-1 rounded-xl border px-3 text-sm font-semibold outline-none focus-visible:ring-2 focus-visible:ring-brand-teal",
                  rating === value
                    ? "border-brand-teal bg-brand-tint text-brand-teal-hover"
                    : "border-brand-border bg-white text-brand-midnight hover:bg-brand-porcelain"
                )}
              >
                {value === "" ? (
                  "All"
                ) : (
                  <>
                    {value}
                    <StarIcon
                      aria-label="stars"
                      className="size-3.5 fill-brand-rating text-brand-rating"
                    />
                  </>
                )}
              </Link>
            ))}
          </nav>
          <ReviewSelects period={filters.period} sort={filters.sort} />
        </div>

        <ReviewList
          // A new filter or a changed review starts the list again from the first page.
          key={JSON.stringify([filters, summary, reviews])}
          productId={productId}
          filters={filters}
          reviews={reviews}
          pagination={pagination}
        />
      </div>
    </div>
  )
}
