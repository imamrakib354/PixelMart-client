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
          className="font-display text-xl font-extrabold text-brand-midnight"
        >
          Your products
        </h2>
        <label className="relative block">
          <span className="sr-only">Search products</span>
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-brand-steel"
          />
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search products"
            className="h-11 w-full rounded-xl border border-brand-border bg-white pr-3 pl-10 text-[15px] text-brand-midnight outline-none placeholder:text-brand-steel focus-visible:border-brand-teal focus-visible:ring-3 focus-visible:ring-brand-teal/20"
          />
        </label>
      </div>

      <ul className="max-h-72 divide-y divide-brand-border overflow-y-auto border-t border-brand-border lg:max-h-[calc(100dvh-340px)] lg:min-h-60">
        {matching.length === 0 && (
          <li className="px-4 py-8 text-center text-brand-steel">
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
                  "flex w-full items-center gap-3 border-l-4 px-3 py-3 text-left outline-none focus-visible:bg-brand-porcelain",
                  active
                    ? "border-brand-teal bg-brand-tint/70"
                    : "border-transparent hover:bg-brand-porcelain/70"
                )}
              >
                <ProductThumb
                  src={product.thumbnailUrl}
                  className="h-14 w-20 rounded-xl"
                />
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-bold text-brand-midnight">
                    {product.name}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-brand-steel">
                    {total === 0 ? (
                      "No reviews yet"
                    ) : (
                      <>
                        <StarIcon
                          aria-hidden="true"
                          className="size-3.5 fill-brand-rating text-brand-rating"
                        />
                        <span className="font-semibold text-brand-midnight">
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
