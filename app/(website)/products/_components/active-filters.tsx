import Link from "next/link"
import { XIcon } from "lucide-react"

import { exploreHref, priceLabel, ratingOptions } from "../_lib/explore"
import type { Category, PublicProductsQuery } from "@/lib/types/productTypes"

/** Removable chips for the search and every active filter, plus "Clear filters" (keeps the sort). */
export function ActiveFilters({
  query,
  params,
  categories,
}: {
  query: PublicProductsQuery
  params: string
  categories: Category[]
}) {
  const price = priceLabel(query.minPrice, query.maxPrice)
  const rating = ratingOptions.find(
    (option) => option.value && option.value === query.rating
  )
  // One removable chip per active filter: its label and the params it removes.
  const chips: { label: string; remove: Record<string, null> }[] = []
  if (query.search) {
    chips.push({ label: `“${query.search}”`, remove: { search: null } })
  }
  if (query.category) {
    const category = categories.find((item) => item.slug === query.category)
    chips.push({
      label: category?.name ?? query.category,
      remove: { category: null },
    })
  }
  if (price) {
    chips.push({ label: price, remove: { minPrice: null, maxPrice: null } })
  }
  if (rating) {
    chips.push({ label: `Rating ${rating.label}`, remove: { rating: null } })
  }
  if (query.fileType) {
    chips.push({
      label: query.fileType.toUpperCase(),
      remove: { fileType: null },
    })
  }

  if (chips.length === 0) return null

  const clearAll = exploreHref(params, {
    search: null,
    category: null,
    minPrice: null,
    maxPrice: null,
    rating: null,
    fileType: null,
  })

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-sm font-medium text-brand-steel">Filtered by:</span>
      <ul className="flex flex-wrap gap-2">
        {chips.map((chip) => (
          <li key={chip.label}>
            <Link
              href={exploreHref(params, chip.remove)}
              aria-label={`Remove filter ${chip.label}`}
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-brand-teal/30 bg-brand-tint pr-2.5 pl-3.5 text-sm font-semibold text-brand-teal-hover transition-colors outline-none hover:border-brand-teal hover:bg-brand-tint-hover focus-visible:ring-2 focus-visible:ring-brand-teal"
            >
              {chip.label}
              <XIcon aria-hidden="true" className="size-4" />
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href={clearAll}
        className="ml-1 rounded-sm text-sm font-semibold text-brand-steel underline underline-offset-4 outline-none hover:text-brand-midnight focus-visible:ring-2 focus-visible:ring-brand-teal"
      >
        Clear filters
      </Link>
    </div>
  )
}
