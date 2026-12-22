import Link from "next/link"
import { ExternalLinkIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import { RatingBars } from "@/components/product/rating-bars"
import { Stars } from "@/components/product/stars"
import { toQueryString } from "@/lib/helpers/query-string"
import type { ListQuery } from "@/lib/types/orderTypes"
import type { RatingTotals, SellerReviewProduct } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/** The chosen product with its average rating and the 5 to 1 star bars. */
export function RatingSummary({
  product,
  summary,
  params,
}: {
  product: SellerReviewProduct
  summary: RatingTotals
  params: ListQuery
}) {
  const { total, average, counts } = summary

  return (
    <section
      aria-label={`Rating of ${product.name}`}
      className={cn(
        cardClass,
        "grid grid-cols-[112px_minmax(0,1fr)] items-start gap-4 bg-gradient-to-br from-brand-tint to-white p-4 sm:grid-cols-[180px_minmax(0,1fr)] sm:gap-5 sm:p-5 xl:grid-cols-[200px_minmax(0,1fr)_minmax(200px,260px)] xl:items-center"
      )}
    >
      <ProductThumb
        src={product.thumbnailUrl}
        className="aspect-[4/3] h-auto w-full rounded-xl"
      />
      <div className="min-w-0">
        <h2 className="font-display text-xl leading-snug font-extrabold text-brand-midnight">
          {product.name}
        </h2>
        <p className="mt-2 font-display text-5xl leading-none font-extrabold text-brand-midnight tabular-nums">
          {total === 0 ? "–" : average.toFixed(1)}
        </p>
        <div className="mt-2">
          <Stars value={average} className="size-5" />
        </div>
        <p className="mt-1 text-brand-steel">
          {total} {total === 1 ? "review" : "reviews"}
        </p>
        {product.isPublic && (
          <Link
            href={`/products/${product.id}`}
            className="mt-2 inline-flex items-center gap-1.5 rounded-sm text-sm font-semibold text-brand-teal underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            View product page
            <ExternalLinkIcon aria-hidden="true" className="size-4" />
          </Link>
        )}
      </div>
      <div className="col-span-2 xl:col-span-1 xl:border-l xl:border-brand-border xl:pl-4">
        <RatingBars
          counts={counts}
          active={params.rating ?? ""}
          // Keeps the product and the sorting, and goes back to page 1.
          hrefFor={(rating) =>
            `/dashboard/seller/reviews${toQueryString({
              productId: product.id,
              sort: params.sort,
              rating,
            })}`
          }
        />
      </div>
    </section>
  )
}
