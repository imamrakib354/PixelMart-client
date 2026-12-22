import Image from "next/image"
import Link from "next/link"
import { ArrowUpRightIcon, CheckIcon, StarIcon } from "lucide-react"

import {
  headingClass,
  liftClass,
  mutedClass,
  panelClass,
  strongClass,
  textLinkClass,
} from "../../../_components/overview/overview-styles"
import { Reveal } from "@/components/shared/reveal"
import { formatBdt } from "@/lib/format"
import { toQueryString } from "@/lib/helpers/query-string"
import { skipImageOptimizer } from "@/lib/image"
import type { BestSeller } from "@/lib/types/dashboardTypes"
import { cn } from "@/lib/utils"

/** The store's best sellers of all time. Choosing one shows it in the panel above. */
export function BestSellers({
  products,
  selectedId,
  months,
}: {
  products: BestSeller[]
  selectedId: string | null
  /** The period in the URL, which stays the same. */
  months?: string
}) {
  const mostUnits = products[0]?.units ?? 0

  return (
    <section aria-labelledby="best-heading">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 id="best-heading" className={cn(headingClass, "text-2xl")}>
            Best-selling products
          </h2>
          <p className={cn("text-[15px]", mutedClass)}>
            All time. Choose a product to see its own months above.
          </p>
        </div>
        <Link
          href="/dashboard/seller/products?sort=sales"
          className={textLinkClass}
        >
          View all products
          <ArrowUpRightIcon aria-hidden="true" className="size-4" />
        </Link>
      </div>

      {products.length === 0 && (
        <p className={cn(panelClass, "mt-4 p-8 text-center", mutedClass)}>
          Nothing sold yet. Your best sellers appear here after the first
          verified sale.
        </p>
      )}
      <ol className="mt-4 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {products.map((product, index) => {
          const selected = product.id === selectedId
          return (
            <Reveal as="li" key={product.id} index={index} columns={3}>
              <Link
                // Choosing the open product again goes back to the whole store.
                href={`/dashboard/seller${toQueryString({ months, productId: selected ? "" : product.id })}#performance`}
                aria-current={selected ? "true" : undefined}
                className={cn(
                  panelClass,
                  liftClass,
                  "group block overflow-hidden",
                  selected && "border-brand-teal ring-2 ring-brand-teal"
                )}
              >
                <span className="relative block aspect-[16/9] overflow-hidden bg-brand-tint">
                  {product.thumbnailUrl && (
                    <Image
                      src={product.thumbnailUrl}
                      alt=""
                      fill
                      sizes="(min-width: 1280px) 360px, (min-width: 640px) 50vw, 100vw"
                      unoptimized={skipImageOptimizer(product.thumbnailUrl)}
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transform-none"
                    />
                  )}
                  <span className="absolute top-3 left-3 rounded-full bg-brand-midnight/85 px-3 py-1 text-sm font-bold text-white">
                    #{index + 1}
                  </span>
                  {selected && (
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-brand-teal px-3 py-1 text-sm font-bold text-white">
                      <CheckIcon aria-hidden="true" className="size-4" />
                      Shown above
                    </span>
                  )}
                </span>
                <span className="block p-4">
                  <span className="flex items-center justify-between gap-3">
                    <span className={cn("truncate font-bold", strongClass)}>
                      {product.name}
                    </span>
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center gap-1 text-sm",
                        mutedClass
                      )}
                    >
                      {product.totalReviews > 0 && (
                        <StarIcon
                          aria-hidden="true"
                          className="size-4 fill-brand-rating text-brand-rating"
                        />
                      )}
                      {product.totalReviews
                        ? `${product.averageRating.toFixed(1)} (${product.totalReviews})`
                        : "No reviews"}
                    </span>
                  </span>
                  <span className="mt-3 flex items-baseline justify-between gap-3">
                    <span className={cn("text-[15px]", mutedClass)}>
                      <strong className={strongClass}>{product.units}</strong>{" "}
                      sold
                    </span>
                    <span className="font-display text-lg font-extrabold text-brand-teal-hover tabular-nums dark:text-brand-turquoise">
                      {formatBdt(product.earningsPaisa)}
                    </span>
                  </span>
                  {/* Units compared with the best seller. */}
                  <span
                    aria-hidden="true"
                    className="mt-2 block h-1.5 overflow-hidden rounded-full bg-brand-border/60 dark:bg-white/10"
                  >
                    <span
                      className="block h-full rounded-full bg-violet-500"
                      style={{ width: `${(product.units / mostUnits) * 100}%` }}
                    />
                  </span>
                </span>
              </Link>
            </Reveal>
          )
        })}
      </ol>
    </section>
  )
}
