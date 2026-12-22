import Link from "next/link"
import { ArrowUpRightIcon, PencilLineIcon, StarIcon } from "lucide-react"

import {
  headingClass,
  mutedClass,
  panelClass,
  strongClass,
  textLinkClass,
} from "../../../_components/overview/overview-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import type { EligibleProduct } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/** Bought products without a review. The button opens the review form on the product page. */
export function ReadyToReview({
  products,
  total,
}: {
  products: EligibleProduct[]
  /** Every waiting product, not only the ones shown. */
  total: number
}) {
  return (
    <section
      aria-labelledby="review-heading"
      className={cn(panelClass, "h-full p-5 sm:p-6")}
    >
      <div className="flex items-center justify-between gap-3">
        <h2 id="review-heading" className={headingClass}>
          Ready to review
          {total > 0 && (
            <span className="ml-2 rounded-full bg-amber-100 px-2.5 py-0.5 text-base text-amber-800 tabular-nums dark:bg-amber-400/20 dark:text-amber-200">
              {total}
            </span>
          )}
        </h2>
        <Link href="/dashboard/buyer/reviews" className={textLinkClass}>
          My reviews
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="py-10 text-center">
          <StarIcon
            aria-hidden="true"
            className="mx-auto size-9 text-brand-rating"
          />
          <p className={cn("mt-2", mutedClass)}>
            Nothing is waiting for your review.
          </p>
        </div>
      ) : (
        <ul className="mt-3 divide-y divide-brand-border dark:divide-white/10">
          {products.map((product) => (
            <li key={product.id} className="flex items-center gap-4 py-3.5">
              <ProductThumb
                src={product.thumbnailUrl}
                className="h-14 w-[74px]"
              />
              <div className="min-w-0 flex-1">
                <p className={cn("line-clamp-2 font-bold", strongClass)}>
                  {product.name}
                </p>
                <Link
                  href={`/products/${product.id}#write-review`}
                  aria-label={`Write a review of ${product.name}`}
                  className={textLinkClass}
                >
                  <PencilLineIcon aria-hidden="true" className="size-4" />
                  Write a review
                </Link>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
