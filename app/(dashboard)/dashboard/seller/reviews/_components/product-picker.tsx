"use client"

import { useState } from "react"
import Link from "next/link"
import { SearchIcon, StarIcon } from "lucide-react"

import { cardClass } from "../../../_components/dashboard-styles"
import { ProductThumb } from "../../../_components/product-thumb"
import type { SellerReviewProduct } from "@/lib/types/reviewTypes"
import { cn } from "@/lib/utils"

/** The seller's products with their average rating. Choosing one shows its reviews. */
export function ProductPicker({
  products,
  selectedId,
}: {
  products: SellerReviewProduct[]
  selectedId: string
}) {
  const [search, setSearch] = useState("")
  const matching = products.filter((product) =>
    product.name.toLowerCase().includes(search.trim().toLowerCase())
  )

  return (
    <section
      aria-labelledby="products-heading"
      className={cn(cardClass, "overflow-hidden lg:sticky lg:top-24")}
    >
      <div className="space-y-3 p-4">
        <h2
          id="products-heading"
          className="font-display text-xl font-extrabold text-foreground"
        >
          Your products
        </h2>
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            className="h-11 w-full rounded-xl border border-input bg-field pr-3 pl-10 text-[15px] text-foreground outline-none placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-3 focus-visible:ring-ring/20"
          />
        </label>
      </div>

      <ul className="max-h-72 divide-y divide-border overflow-y-auto border-t border-border lg:max-h-[calc(100dvh-340px)] lg:min-h-60">
        {matching.length === 0 && (
          <li className="px-4 py-8 text-center text-muted-foreground">
            No product matches.
          </li>
        )}
        {matching.map((product) => {
          const total = product.totalReviews
          const active = product.id === selectedId
          return (
            <li key={product.id}>
              <Link
                href={`/dashboard/seller/reviews?productId=${product.id}`}
                scroll={false}
                aria-current={active ? "true" : undefined}
                className={cn(
                  "flex w-full items-center gap-3 border-l-4 px-3 py-3 text-left outline-none focus-visible:bg-hover",
                  active
                    ? "border-primary bg-accent/70"
                    : "border-transparent hover:bg-hover/70"
                )}
              >
                <ProductThumb
                  src={product.thumbnailUrl}
                  className="h-14 w-20 rounded-xl"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold text-foreground">
                    {product.name}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    {total === 0 ? (
                      "No reviews yet"
                    ) : (
                      <>
                        <StarIcon
                          aria-hidden="true"
                          className="size-3.5 fill-rating text-rating"
                        />
                        <span className="font-semibold text-foreground">
                          {product.averageRating.toFixed(1)}
                        </span>
                        · {total} {total === 1 ? "review" : "reviews"}
                      </>
                    )}
                  </span>
                </span>
              </Link>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
